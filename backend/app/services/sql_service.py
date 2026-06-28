import sqlite3
from pathlib import Path

from fastapi import HTTPException


class SQLService:

    BLOCKED_KEYWORDS = {
        "insert",
        "update",
        "delete",
        "drop",
        "alter",
        "truncate",
        "create",
        "replace",
        "attach",
        "detach",
        "vacuum",
        "pragma",
    }

    @classmethod
    def execute_select_query(
        cls,
        database_path: Path,
        query: str,
    ):
        query = query.strip()

        if not query:
            raise HTTPException(
                status_code=400,
                detail="Query cannot be empty.",
            )

        lower_query = query.lower()

        if not lower_query.startswith("select"):
            raise HTTPException(
                status_code=400,
                detail="Only SELECT queries are allowed.",
            )

        for keyword in cls.BLOCKED_KEYWORDS:
            if keyword in lower_query:
                raise HTTPException(
                    status_code=400,
                    detail=f"Blocked SQL keyword: {keyword.upper()}",
                )

        try:
            connection = sqlite3.connect(database_path)
            connection.row_factory = sqlite3.Row

            cursor = connection.cursor()
            cursor.execute(query)

            rows = [dict(row) for row in cursor.fetchall()]
            columns = [column[0] for column in cursor.description]

            connection.close()

            return {
                "success": True,
                "row_count": len(rows),
                "columns": columns,
                "rows": rows,
            }

        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=str(e),
            )