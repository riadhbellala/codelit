from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import uuid

class RepoImport(BaseModel):
    github_url: str

class RepoResponse(BaseModel):
    id: uuid.UUID
    user_id: uuid.UUID
    github_repo_id: str
    name: str
    full_name: str
    description: Optional[str] = None
    default_branch: str
    is_private: bool
    status: str
    summary: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
