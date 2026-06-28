from datetime import datetime

from sqlalchemy import Column, DateTime, Integer, Text

from app.db import Base


class QueryHistory(Base):
    __tablename__ = "query_history"

    id = Column(Integer, primary_key=True, index=True)

    database_name = Column(Text, nullable=False)

    query = Column(Text, nullable=False)

    executed_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )