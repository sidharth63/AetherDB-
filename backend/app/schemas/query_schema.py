from pydantic import BaseModel, Field


class SQLQueryRequest(BaseModel):
    query: str = Field(
        ...,
        min_length=1,
        description="SQL SELECT query",
        examples=[
            "SELECT * FROM users;"
        ],
    )


class SQLQueryResponse(BaseModel):
    success: bool
    row_count: int
    columns: list[str]
    rows: list[dict]