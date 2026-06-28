from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db import get_db
from app.schemas import SQLQueryRequest
from app.services.database_service import DatabaseService
from app.services.query_history_service import QueryHistoryService
from app.services.schema_service import SchemaService
from app.services.sql_service import SQLService

router = APIRouter(
    prefix="/database",
    tags=["Database"],
)


@router.post("/upload")
async def upload_database(file: UploadFile = File(...)):
    return DatabaseService.upload_database(file)


@router.get("/schema/{database_name}")
async def get_schema(database_name: str):
    database_path = DatabaseService.STORAGE_DIR / database_name

    if not database_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Database not found.",
        )

    return {
        "success": True,
        "database": database_name,
        "schema": SchemaService.get_schema(database_path),
    }


@router.post("/query/{database_name}")
async def execute_query(
    database_name: str,
    request: SQLQueryRequest,
    db: Session = Depends(get_db),
):
    database_path = DatabaseService.STORAGE_DIR / database_name

    if not database_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Database not found.",
        )

    result = SQLService.execute_select_query(
        database_path=database_path,
        query=request.query,
    )

    QueryHistoryService.save_query(
        db=db,
        database_name=database_name,
        query=request.query,
    )

    return result


@router.get("/history")
async def get_history(
    db: Session = Depends(get_db),
):
    return QueryHistoryService.list_queries(db)