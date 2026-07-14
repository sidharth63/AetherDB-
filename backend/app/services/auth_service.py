from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
)
from app.repositories.user_repository import UserRepository
from app.schemas.auth import UserCreate, UserLogin


class AuthService:

    @staticmethod
    def register(db: Session, user: UserCreate):

        if UserRepository.get_user_by_email(db, user.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

        if UserRepository.get_user_by_username(db, user.username):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already exists",
            )

        hashed_password = hash_password(user.password)

        return UserRepository.create_user(
            db=db,
            username=user.username,
            email=user.email,
            hashed_password=hashed_password,
        )

    @staticmethod
    def login(db: Session, credentials: UserLogin):

        user = UserRepository.get_user_by_email(
            db,
            credentials.email,
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
            )

        if not verify_password(
            credentials.password,
            user.hashed_password,
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
            )

        token = create_access_token(
            {
                "sub": user.email,
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer",
            "user": user,
        }