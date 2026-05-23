from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.session import engine, Base
from app.api.v1 import (auth_router, repos_router, files_router, ai_router, chat_router)

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(title="Codelit API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth_router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(repos_router, prefix="/api/v1/repos", tags=["repos"])
app.include_router(files_router, prefix="/api/v1/files", tags=["files"])
app.include_router(ai_router, prefix="/api/v1/ai", tags=["ai"])
app.include_router(chat_router, prefix="/api/v1/chat", tags=["chat"])

@app.get("/")
async def root():
    return {"status": "ok", "service": "Codelit API"}
