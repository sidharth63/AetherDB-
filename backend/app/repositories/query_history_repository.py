from sqlalchemy.orm import Session

from app.models.query_history import QueryHistory


class QueryHistoryRepository:

    @staticmethod
    def create(
        db: Session,
        database_name: str,
        query: str,
    ):
        history = QueryHistory(
            database_name=database_name,
            query=query,
        )

        db.add(history)
        db.commit()
        db.refresh(history)

        return history

    @staticmethod
    def get_all(db: Session):
        return (
            db.query(QueryHistory)
            .order_by(QueryHistory.executed_at.desc())
            .all()
        )