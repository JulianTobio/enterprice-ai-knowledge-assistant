from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from app.core.config import PROJECT_TITLE
from app.api.api import router as api_router
from app.db.database import engine
import app.models.db_models as models
from app.errors.file_errors import FileNotFoundError, FileTooLargeError, FileExtensionNotAllowedError
from app.errors.account_errors import InvalidEmailError, PasswordToShortError, UserAlreadyExistsError, InvalidPasswordError, UserNotFoundError, InvalidAccessTokenError, InvalidRefreshTokenError
from app.errors.repository_errors import EntityNotFoundError

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=PROJECT_TITLE,
    version="0.1.0",
)

@app.exception_handler(FileNotFoundError)
async def file_not_found_handler(request: Request, exc: FileNotFoundError):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content= {"message":"File not found."}
    )

@app.exception_handler(FileTooLargeError)
async def file_too_large_handler(request: Request, exc: FileTooLargeError):
    return JSONResponse(
        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
        content= {"message":"File size exceeds the 5MB maximum limit."}
    )


@app.exception_handler(FileExtensionNotAllowedError)
async def file_not_allowed_handler(request: Request, exc: FileExtensionNotAllowedError):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content= {"message":"Invalid file type extension."}
    )

@app.exception_handler(EntityNotFoundError)
async def file_not_found_handler(request: Request, exc: EntityNotFoundError):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content= {"message":"Entity not found."}
    )

@app.exception_handler(InvalidEmailError)
async def invalid_email_handler(request: Request, exc: InvalidEmailError):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content= {"message":"Provide a valid email address."}
    )

@app.exception_handler(PasswordToShortError)
async def password_to_short_handler(request: Request, exc: PasswordToShortError):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content= {"message":"Password shoul be more than 6 characters."}
    )

@app.exception_handler(UserAlreadyExistsError)
async def user_already_exist_handler(request: Request, exc: UserAlreadyExistsError):
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content= {"message":"A user with this email address already exists."}
    )

@app.exception_handler(InvalidPasswordError)
async def invalid_password_handler(request: Request, exc: InvalidPasswordError):
    return JSONResponse(
        status_code=status.HTTP_401_UNAUTHORIZED,
        content= {"message":"Incorrect username or password."},
        headers={"WWW-Authenticate": "Bearer"}
    )

@app.exception_handler(UserNotFoundError)
async def invalid_password_handler(request: Request, exc: UserNotFoundError):
    return JSONResponse(
        status_code=status.HTTP_401_UNAUTHORIZED,
        content= {"message":"Incorrect username or password."},
        headers={"WWW-Authenticate": "Bearer"}
    )

@app.exception_handler(InvalidAccessTokenError)
async def invalid_access_token_handler(request: Request, exc: InvalidAccessTokenError):
    return JSONResponse(
        status_code=status.HTTP_401_UNAUTHORIZED,
        content= {"message":"Invalid access token error."},
        headers={"WWW-Authenticate": "Bearer"}
    )

@app.exception_handler(InvalidRefreshTokenError)
async def invalid_refresh_token_handler(request: Request, exc: InvalidRefreshTokenError):
    return JSONResponse(
        status_code=status.HTTP_401_UNAUTHORIZED,
        content= {"message":"Invalid refresh token error."},
        headers={"WWW-Authenticate": "Bearer"}
    )

app.include_router(api_router)