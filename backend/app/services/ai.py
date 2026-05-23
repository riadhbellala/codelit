import logging
from typing import List, Dict, Any
from groq import AsyncGroq
from app.core.config import settings

logger = logging.getLogger(__name__)

client = AsyncGroq(api_key=settings.GROQ_API_KEY) if settings.GROQ_API_KEY else None

MODEL = "llama-3.3-70b-versatile"


async def explain_file(file_path: str, content: str, repo_name: str) -> str:
    if not content or not content.strip():
        return "This file appears to be empty."

    if not client:
        return "AI explanation not configured yet."

    try:
        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert software engineer. "
                        "Explain code files clearly and concisely. "
                        "Focus on: purpose, main logic, key functions, "
                        "and how it fits in the overall project."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"Explain this file from the {repo_name} repository.\n"
                        f"File path: {file_path}\n\n"
                        f"Code:\n{content[:3000]}"
                    ),
                },
            ],
            temperature=0.3,
            max_tokens=1024,
        )
        return response.choices[0].message.content
    except Exception as e:
        logger.error(f"Groq explain_file error: {e}")
        return "Unable to generate explanation at this time."


async def generate_repo_summary(repo_name: str, file_paths: List[str]) -> str:
    if not client:
        return "AI explanation not configured yet."

    try:
        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert software architect. "
                        "Analyze repository structure and provide "
                        "clear, useful summaries for developers."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"Summarize this repository based on its file structure.\n"
                        f"Repository: {repo_name}\n"
                        f"Files ({len(file_paths)} total):\n"
                        f"{chr(10).join(file_paths[:50])}\n\n"
                        f"Provide: purpose, tech stack, architecture, "
                        f"and key directories."
                    ),
                },
            ],
            temperature=0.3,
            max_tokens=1024,
        )
        return response.choices[0].message.content
    except Exception as e:
        logger.error(f"Groq generate_repo_summary error: {e}")
        return "Unable to generate summary at this time."


async def answer_question(
    question: str,
    context_files: List[Dict[str, Any]],
    repo_name: str,
) -> str:
    if not client:
        return "AI explanation not configured yet."

    context = ""
    for f in context_files:
        path = f.get("path", "unknown")
        file_content = f.get("content", "")
        context += f"File: {path}\n{file_content[:500]}\n\n"

    try:
        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert software engineer "
                        "helping developers understand a codebase. "
                        "Answer questions based on the provided "
                        "code context. Be specific and reference "
                        "actual code when possible."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"Repository: {repo_name}\n\n"
                        f"Relevant code context:\n{context}\n"
                        f"Question: {question}"
                    ),
                },
            ],
            temperature=0.4,
            max_tokens=1024,
        )
        return response.choices[0].message.content
    except Exception as e:
        logger.error(f"Groq answer_question error: {e}")
        return "Unable to generate explanation at this time."
