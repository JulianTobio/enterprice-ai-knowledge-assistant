from fastapi import FastAPI, HTTPException, Request, status
from app.core.config import PROJECT_TITLE
from app.api.api import router as api_router
from app.db.database import engine
import app.models.db_models as models
from app.errors.file_errors import FileNotFoundError, FileTooLargeError, FileExtensionNotAllowedError
from app.errors.repository_errors import EntityNotFoundError

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=PROJECT_TITLE,
    version="0.1.0",
)

@app.exception_handler(FileNotFoundError)
async def file_not_found_handler(request: Request, exc: FileNotFoundError):
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="File not found."
    )

@app.exception_handler(FileTooLargeError)
async def file_too_large_handler(request: Request, exc: FileTooLargeError):
    return HTTPException(
        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
        detail="File size exceeds the 5MB maximum limit."
    )


@app.exception_handler(FileExtensionNotAllowedError)
async def file_not_allowed_handler(request: Request, exc: FileExtensionNotAllowedError):
    return HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Invalid file type extension."
    )

@app.exception_handler(EntityNotFoundError)
async def file_not_found_handler(request: Request, exc: EntityNotFoundError):
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Entity not found."
    )

app.include_router(api_router)