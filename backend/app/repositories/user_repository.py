from uuid import UUID

from sqlalchemy.orm import Session

from app.models.user import User


class UserRepository:

    def create_user(self, db: Session, user: User):
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    def get_by_email(self, db: Session, email: str):
        return db.query(User).filter(User.email == email).first()

    def get_by_username(self, db: Session, username: str):
        return db.query(User).filter(User.username == username).first()

    def get_by_id(self, db: Session, user_id: UUID):
        return db.query(User).filter(User.id == user_id).first()

    def get_by_verification_token(self, db: Session, token: str):
        return (
            db.query(User)
            .filter(User.verification_token == token)
            .first()
        )


user_repository = UserRepository()