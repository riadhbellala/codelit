from fastapi import APIRouter, Depends, Request, Response, HTTPException
from fastapi.responses import RedirectResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import httpx
from app.db.session import get_db
from app.models.database import User
from app.core.config import settings
from app.core.security import create_access_token
from app.core.dependencies import get_current_user

router = APIRouter()

@router.get("/github")
async def github_login():
    url = f"https://github.com/login/oauth/authorize?client_id={settings.GITHUB_CLIENT_ID}&redirect_uri={settings.GITHUB_REDIRECT_URI}&scope=read:user user:email repo"
    # redirect directly to github
    return RedirectResponse(url=url)

@router.get("/callback")
async def github_callback(code: str, response: Response, db: AsyncSession = Depends(get_db)):
    async with httpx.AsyncClient() as client:
        token_res = await client.post(
            "https://github.com/login/oauth/access_token",
            headers={"Accept": "application/json"},
            data={
                "client_id": settings.GITHUB_CLIENT_ID,
                "client_secret": settings.GITHUB_CLIENT_SECRET,
                "code": code,
                "redirect_uri": settings.GITHUB_REDIRECT_URI,
            }
        )
        token_data = token_res.json()
        access_token = token_data.get("access_token")
        if not access_token:
            raise HTTPException(status_code=400, detail="Failed to get access token")

        user_res = await client.get(
            "https://api.github.com/user",
            headers={"Authorization": f"Bearer {access_token}"}
        )
        user_data = user_res.json()
        github_id = str(user_data["id"])

        email_res = await client.get(
            "https://api.github.com/user/emails",
            headers={"Authorization": f"Bearer {access_token}"}
        )
        emails = email_res.json()
        primary_email = next((email["email"] for email in emails if email.get("primary")), None)

        query = select(User).where(User.github_id == github_id)
        result = await db.execute(query)
        user = result.scalar_one_or_none()

        if user:
            user.email = primary_email
            user.name = user_data.get("name") or user_data.get("login")
            user.avatar_url = user_data.get("avatar_url")
            user.github_access_token = access_token
        else:
            user = User(
                github_id=github_id,
                email=primary_email,
                name=user_data.get("name") or user_data.get("login"),
                avatar_url=user_data.get("avatar_url"),
                github_access_token=access_token
            )
            db.add(user)
        
        await db.commit()
        await db.refresh(user)

        jwt_token = create_access_token({"sub": str(user.id)})

        res = RedirectResponse(url=f"{settings.FRONTEND_URL}/dashboard")
        res.set_cookie(
            key="codelit_session",
            value=jwt_token,
            httponly=True,
            secure=False,
            samesite="lax",
            max_age=604800
        )
        return res

@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("codelit_session")
    return {"message": "logged out"}

@router.get("/me")
async def get_me(user: User = Depends(get_current_user)):
    return {
        "id": str(user.id),
        "github_id": user.github_id,
        "email": user.email,
        "name": user.name,
        "avatar_url": user.avatar_url
    }
