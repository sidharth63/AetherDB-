from sqlalchemy.orm import Session

from app.repositories.database_repository import DatabaseRepository


class DatabaseMetadataService:

    @staticmethod
    def save_database(
        db: Session,
        database_name: str,
        file_path: str,
        file_size: int,
        table_count: int,
    ):
        existing = DatabaseRepository.get_by_name(
            db=db,
            database_name=database_name,
        )

        if existing:
            return existing

        return DatabaseRepository.create(
            db=db,
            database_name=database_name,
            file_path=file_path,
            file_size=file_size,
            table_count=table_count,
        )

    @staticmethod
    def get_all(db: Session):
        return DatabaseRepository.get_all(db)