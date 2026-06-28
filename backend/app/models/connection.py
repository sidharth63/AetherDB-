from sqlalchemy import Column, Integer, String, ForeignKey, DateTime # pyright: ignore[reportMissingImports]
from sqlalchemy.sql import func # pyright: ignore[reportMissingImports]

from app.db.base import Base


class Connection(Base):
    __tablename__ = "connections"

    id = Column(Integer, primary_key=True, index=True)

    database_id = Column(Integer, ForeignKey("databases.id"))

    host = Column(String)
    port = Column(String)
    username = Column(String)
    password = Column(String)
    database_name = Column(String)

    created_at = Column(DateTime(timezone=True), server_default=func.now())