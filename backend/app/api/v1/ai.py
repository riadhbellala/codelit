from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
import uuid

from app.db.session import get_db
from app.core.dependencies import get_current_user
from app.models.database import User, Repository, RepoFile
from app.services.ai import explain_file, generate_repo_summary

router = APIRouter()


class ExplainRequest(BaseModel):
    file_path: str


@router.post("/{repo_id}/explain")
async def explain(
    repo_id: str,
    payload: ExplainRequest,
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

    file_query = select(RepoFile).where(
        RepoFile.repo_id == repo.id, RepoFile.path == payload.file_path
    )
    file_result = await db.execute(file_query)
    file = file_result.scalar_one_or_none()
    if not file:
        raise HTTPException(status_code=404, detail="File not found")

    if file.ai_explanation:
        return {"file_path": file.path, "explanation": file.ai_explanation}

    explanation = await explain_file(
        file_path=file.path,
        content=file.content or "",
        repo_name=repo.name,
    )
    file.ai_explanation = explanation
    await db.commit()

    return {"file_path": file.path, "explanation": explanation}


@router.get("/{repo_id}/summary")
async def get_summary(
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

    if repo.summary and "Unable to generate" not in repo.summary:
        return {"repo_name": repo.name, "summary": repo.summary}

    # Generate now
    files_query = select(RepoFile.path).where(RepoFile.repo_id == repo.id)
    files_result = await db.execute(files_query)
    file_paths = [row[0] for row in files_result.all()]

    summary = await generate_repo_summary(
        repo_name=repo.name, file_paths=file_paths
    )
    repo.summary = summary
    await db.commit()

    return {"repo_name": repo.name, "summary": summary}
