from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid

from app.db.session import get_db
from app.core.dependencies import get_current_user
from app.models.database import User, Repository, RepoFile, ChatMessage
from app.schemas.chat import MessageCreate, MessageResponse, ChatResponse
from app.services.ai import answer_question

router = APIRouter()


@router.get("/{repo_id}/messages", response_model=List[MessageResponse])
async def get_messages(
    repo_id: str,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    try:
        parsed_id = uuid.UUID(repo_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid repo ID")

    query = select(Repository).where(Repository.id == parsed_id)
    result = await db.execute(query)
    repo = result.scalar_one_or_none()
    if not repo:
        raise HTTPException(status_code=404, detail="Repo not found")
    if repo.user_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    msg_query = (
        select(ChatMessage)
        .where(ChatMessage.repo_id == repo.id)
        .order_by(ChatMessage.created_at.asc())
    )
    msg_result = await db.execute(msg_query)
    messages = msg_result.scalars().all()
    return messages


@router.post("/{repo_id}/messages", response_model=ChatResponse)
async def send_message(
    repo_id: str,
    payload: MessageCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    try:
        parsed_id = uuid.UUID(repo_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid repo ID")

    query = select(Repository).where(Repository.id == parsed_id)
    result = await db.execute(query)
    repo = result.scalar_one_or_none()
    if not repo:
        raise HTTPException(status_code=404, detail="Repo not found")
    if repo.user_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    # Save user message
    user_msg = ChatMessage(
        repo_id=repo.id,
        user_id=user.id,
        role="user",
        content=payload.content,
    )
    db.add(user_msg)
    await db.flush()
    await db.refresh(user_msg)

    # Find relevant files via simple keyword search
    files_query = select(RepoFile).where(RepoFile.repo_id == repo.id)
    files_result = await db.execute(files_query)
    all_files = files_result.scalars().all()

    words = payload.content.lower().split()
    scored = []
    for f in all_files:
        score = sum(1 for w in words if w in f.path.lower())
        scored.append((score, f))

    scored.sort(key=lambda x: x[0], reverse=True)
    relevant = [f for _, f in scored[:3] if scored[0][0] > 0]

    if not relevant:
        relevant = list(all_files)[:3]

    context_files = [
        {"path": f.path, "content": f.content or ""} for f in relevant
    ]

    # Call AI
    ai_response = await answer_question(
        question=payload.content,
        context_files=context_files,
        repo_name=repo.name,
    )

    # Save assistant message
    assistant_msg = ChatMessage(
        repo_id=repo.id,
        user_id=user.id,
        role="assistant",
        content=ai_response,
    )
    db.add(assistant_msg)
    await db.commit()
    await db.refresh(assistant_msg)

    return ChatResponse(
        user_message=MessageResponse.model_validate(user_msg),
        assistant_message=MessageResponse.model_validate(assistant_msg),
    )
