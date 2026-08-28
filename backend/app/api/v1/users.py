
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.user import UserSignIn, UserSignUp
from app.services.user_service import user_service

router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/signup")
def signup(
    data: UserSignUp,
    db: Session = Depends(get_db),
):
    return user_service.sign_up(db, data)


@router.post("/signin")
def signin(
    data: UserSignIn,
    db: Session = Depends(get_db),
):
    return user_service.sign_in(db, data)