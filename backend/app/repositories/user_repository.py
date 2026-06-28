from sqlalchemy.orm import Session

from app.models.user import User


class UserRepository:

    @staticmethod
    def create_user(db: Session, username: str, email: str):
        user = User(
            username=username,
            email=email,
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        return user

    @staticmethod
    def get_user_by_email(db: Session, email: str):
        return (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

    @staticmethod
    def get_all_users(db: Session):
        return db.query(User).all()