from sqlalchemy import Column, DateTime, Integer, String
from sqlalchemy.sql import func

from app.db.base import Base


class Database(Base):
    __tablename__ = "databases"

    id = Column(Integer, primary_key=True, index=True)

    database_name = Column(String, unique=True, nullable=False)

    file_path = Column(String, nullable=False)

    file_size = Column(Integer, nullable=False)

    table_count = Column(Integer, default=0)

    uploaded_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    last_accessed = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )