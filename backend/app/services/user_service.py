from uuid import uuid4
from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User
from app.repositories.user_repository import user_repository
from app.schemas.user import UserSignIn, UserSignUp
from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token,
)


class UserService:

    def sign_up(self, db: Session, data: UserSignUp):

        existing_email = user_repository.get_by_email(db, data.email)
        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already exists",
            )

        existing_username = user_repository.get_by_username(
            db, data.username
        )
        if existing_username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already exists",
            )

        user = User(
            email=data.email,
            username=data.username,
            password=hash_password(data.password),
            avatar=f"https://robohash.org/{data.username}",
            verification_token=str(uuid4())[:10].upper(),
            verification_token_expiry=datetime.now(timezone.utc)
            + timedelta(hours=1),
        )

        return user_repository.create_user(db, user)

    def sign_in(self, db: Session, data: UserSignIn):

        user = user_repository.get_by_email(db, data.email)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No registered user found with this email",
            )

        if not verify_password(data.password, user.password):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid password",
            )

        token = create_access_token(
            {
                "id": str(user.id),
                "email": user.email,
            }
        )

        return {
            "username": user.username,
            "avatar": user.avatar,
            "email": user.email,
            "id": str(user.id),
            "token": token,
        }


user_service = UserService()