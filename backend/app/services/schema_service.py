from pathlib import Path
import sqlite3

from fastapi import HTTPException


class SchemaService:

    @staticmethod
    def get_connection(database_path: Path):
        return sqlite3.connect(database_path)

    @classmethod
    def get_tables(cls, connection):
        cursor = connection.cursor()

        cursor.execute("""
            SELECT name
            FROM sqlite_master
            WHERE type='table'
            AND name NOT LIKE 'sqlite_%'
            ORDER BY name;
        """)

        return [row[0] for row in cursor.fetchall()]

    @classmethod
    def get_columns(cls, connection, table_name):
        cursor = connection.cursor()

        cursor.execute(f"PRAGMA table_info('{table_name}')")

        columns = []

        for column in cursor.fetchall():
            columns.append({
                "name": column[1],
                "type": column[2],
                "nullable": not bool(column[3]),
                "default": column[4],
                "primary_key": bool(column[5]),
            })

        return columns

    @classmethod
    def get_relationships(cls, connection, table_name):
        cursor = connection.cursor()

        cursor.execute(f"PRAGMA foreign_key_list('{table_name}')")

        relationships = []

        for fk in cursor.fetchall():
            relationships.append({
                "from_column": fk[3],
                "to_table": fk[2],
                "to_column": fk[4],
                "on_update": fk[5],
                "on_delete": fk[6],
            })

        return relationships

    @classmethod
    def get_schema(cls, database_path: Path):
        try:
            connection = cls.get_connection(database_path)

            schema = []

            tables = cls.get_tables(connection)

            for table in tables:
                schema.append({
                    "table_name": table,
                    "columns": cls.get_columns(connection, table),
                    "relationships": cls.get_relationships(connection, table),
                })

            connection.close()

            return {
                "table_count": len(schema),
                "tables": schema,
            }

        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Unable to read schema: {str(e)}",
            )