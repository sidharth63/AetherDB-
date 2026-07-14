from sqlalchemy import create_engine, inspect

from app.core.config import settings


def get_schema():
    """
    Returns the schema of the currently connected SQLite database.
    """

    engine = create_engine(settings.DATABASE_URL)
    inspector = inspect(engine)

    schema = {}

    for table in inspector.get_table_names():
        columns = []

        for column in inspector.get_columns(table):
            columns.append(
                {
                    "name": column["name"],
                    "type": str(column["type"]),
                }
            )

        schema[table] = columns

    return schema