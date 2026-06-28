from sqlalchemy.orm import Session

from app.repositories.query_history_repository import (
    QueryHistoryRepository,
)


class QueryHistoryService:

    @staticmethod
    def save_query(
        db: Session,
        database_name: str,
        query: str,
    ):
        return QueryHistoryRepository.create(
            db=db,
            database_name=database_name,
            query=query,
        )

    @staticmethod
    def list_queries(db: Session):
        return QueryHistoryRepository.get_all(db)