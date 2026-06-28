from pathlib import Path
import shutil

from fastapi import HTTPException, UploadFile

from app.services.schema_service import SchemaService


class DatabaseService:
    STORAGE_DIR = Path("backend/app/storage/databases")

    @classmethod
    def upload_database(cls, file: UploadFile):
        cls.STORAGE_DIR.mkdir(parents=True, exist_ok=True)

        allowed_extensions = {".db", ".sqlite", ".sqlite3"}

        extension = Path(file.filename).suffix.lower()

        if extension not in allowed_extensions:
            raise HTTPException(
                status_code=400,
                detail="Only SQLite database files (.db, .sqlite, .sqlite3) are allowed.",
            )

        file_path = cls.STORAGE_DIR / file.filename

        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        return {
            "success": True,
            "database": file.filename,
            "schema": SchemaService.get_schema(file_path),
        }

    @classmethod
    def list_databases(cls):
        cls.STORAGE_DIR.mkdir(parents=True, exist_ok=True)

        return sorted(
            [
                file.name
                for file in cls.STORAGE_DIR.iterdir()
                if file.is_file()
            ]
        )