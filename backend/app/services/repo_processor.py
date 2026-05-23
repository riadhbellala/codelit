import logging
import uuid
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.database import Repository, User, RepoFile
from app.db.session import AsyncSessionLocal
from app.services.github import get_file_tree, get_file_content

logger = logging.getLogger(__name__)

IGNORE_DIRS = {
    "node_modules", ".git", "venv", "__pycache__",
    "dist", "build", ".next", "coverage", ".idea", ".vscode"
}

IGNORE_EXTS = {
    ".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".pdf", ".zip",
    ".lock", ".map", ".woff", ".woff2", ".ttf", ".eot", ".mp4",
    ".mp3", ".wav", ".webp", ".db"
}

IGNORE_FILES = {
    "package-lock.json", "yarn.lock", "poetry.lock",
    ".DS_Store", ".gitignore"
}

def should_ignore(path: str) -> bool:
    parts = path.split("/")
    filename = parts[-1]
    
    # Check ignored dirs
    for part in parts[:-1]:
        if part in IGNORE_DIRS:
            return True
            
    if filename in IGNORE_FILES:
        return True
        
    for ext in IGNORE_EXTS:
        if filename.lower().endswith(ext):
            return True
            
    return False

async def process_repo(repo_id: uuid.UUID):
    async with AsyncSessionLocal() as db:
        try:
            # 1. Get repo
            query = select(Repository).where(Repository.id == repo_id)
            result = await db.execute(query)
            repo = result.scalar_one_or_none()
            if not repo:
                return

            # 2. Update status
            repo.status = "processing"
            await db.commit()
            await db.refresh(repo)

            # 3. Get user
            user_query = select(User).where(User.id == repo.user_id)
            user_res = await db.execute(user_query)
            user = user_res.scalar_one_or_none()
            if not user or not user.github_access_token:
                raise Exception("User not found or no github token")

            token = user.github_access_token

            # 4. Parse owner/repo
            owner, repo_name = repo.full_name.split("/")

            # 5. Call get_file_tree
            tree = await get_file_tree(owner, repo_name, repo.default_branch, token)

            # 6. Filter files
            files_to_process = []
            for item in tree:
                if item.get("type") != "blob":
                    continue
                path = item.get("path")
                size = item.get("size", 0)
                
                if size > 500 * 1024:
                    continue
                    
                if not should_ignore(path):
                    files_to_process.append(item)

            # 7. For each file (max 100)
            processed_count = 0
            for item in files_to_process[:100]:
                path = item.get("path")
                try:
                    content = await get_file_content(owner, repo_name, path, token)
                    if content is not None:
                        extension = None
                        if "." in path.split("/")[-1]:
                            extension = "." + path.split("/")[-1].split(".")[-1]
                            
                        repo_file = RepoFile(
                            repo_id=repo.id,
                            path=path,
                            name=path.split("/")[-1],
                            extension=extension,
                            content=content
                        )
                        db.add(repo_file)
                        processed_count += 1
                except Exception as e:
                    logger.error(f"Failed to process file {path}: {e}")

            # 8. Generate AI summary
            file_paths = [item.get("path") for item in files_to_process[:100] if item.get("path")]
            try:
                from app.services.ai import generate_repo_summary
                summary = await generate_repo_summary(
                    repo_name=repo.name,
                    file_paths=file_paths
                )
                if "Unable to generate" not in summary:
                    repo.summary = summary
            except Exception as e:
                logger.error(f"Failed to generate repo summary: {e}")

            # 9. Update repo status
            repo.status = "ready"
            repo.processed_at = datetime.utcnow()
            await db.commit()

        except Exception as e:
            logger.error(f"Error processing repo {repo_id}: {e}")
            query = select(Repository).where(Repository.id == repo_id)
            result = await db.execute(query)
            repo = result.scalar_one_or_none()
            if repo:
                repo.status = "failed"
                await db.commit()
