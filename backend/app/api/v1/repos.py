from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid

from app.db.session import get_db
from app.core.dependencies import get_current_user
from app.models.database import User, Repository, RepoFile, ChatMessage
from app.schemas.repo import RepoImport, RepoResponse
from app.services.github import get_repo_info
from app.services.repo_processor import process_repo

router = APIRouter()

@router.post("/", response_model=RepoResponse)
async def import_repo(
    payload: RepoImport,
    background_tasks: BackgroundTasks,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    github_url = payload.github_url
    if not github_url.startswith("https://github.com/"):
        raise HTTPException(status_code=400, detail="Invalid GitHub URL")
        
    parts = github_url.replace("https://github.com/", "").split("/")
    if len(parts) < 2:
        raise HTTPException(status_code=400, detail="Invalid GitHub URL")
        
    owner, repo_name = parts[0], parts[1]
    
    try:
        repo_info = await get_repo_info(owner, repo_name, user.github_access_token)
    except Exception as e:
        raise HTTPException(status_code=400, detail="Could not fetch repo info")

    repo = Repository(
        user_id=user.id,
        github_repo_id=str(repo_info.get("id")),
        name=repo_info.get("name"),
        full_name=repo_info.get("full_name"),
        description=repo_info.get("description"),
        default_branch=repo_info.get("default_branch", "main"),
        is_private=repo_info.get("private", False),
        status="pending"
    )
    db.add(repo)
    await db.commit()
    await db.refresh(repo)

    background_tasks.add_task(process_repo, repo.id)
    
    return repo

@router.get("/", response_model=List[RepoResponse])
async def list_repos(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    query = select(Repository).where(Repository.user_id == user.id).order_by(Repository.created_at.desc())
    result = await db.execute(query)
    repos = result.scalars().all()
    return repos

@router.get("/{repo_id}", response_model=RepoResponse)
async def get_repo(repo_id: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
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
        
    return repo

@router.delete("/{repo_id}")
async def delete_repo(repo_id: str, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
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

    await db.execute(RepoFile.__table__.delete().where(RepoFile.repo_id == repo.id))
    await db.execute(ChatMessage.__table__.delete().where(ChatMessage.repo_id == repo.id))
    
    await db.delete(repo)
    await db.commit()
    
    return {"message": "deleted"}
