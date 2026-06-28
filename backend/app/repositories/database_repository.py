from sqlalchemy.orm import Session

from app.models.database import Database


class DatabaseRepository:

    @staticmethod
    def create(
        db: Session,
        database_name: str,
        file_path: str,
        file_size: int,
        table_count: int,
    ):
        database = Database(
            database_name=database_name,
            file_path=file_path,
            file_size=file_size,
            table_count=table_count,
        )

        db.add(database)
        db.commit()
        db.refresh(database)

        return database

    @staticmethod
    def get_all(
        db: Session,
    ):
        return db.query(Database).all()

    @staticmethod
    def get_by_name(
        db: Session,
        database_name: str,
    ):
        return (
            db.query(Database)
            .filter(Database.database_name == database_name)
            .first()
        )