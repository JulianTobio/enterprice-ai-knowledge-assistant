from datetime import UTC, datetime, timedelta
import jwt
from app.errors.account_errors import InvalidAccessTokenError, InvalidRefreshTokenError
from app.schemas.account import TokenData

SECRET_KEY = "secret-key-for-jwt-testing-with-fastapi"
REFRESH_SECRET_KEY = "refresh-secret-key-for-jwt-testing-with-fastapi"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
REFRESH_TOKEN_EXPIRE_MINUTES =  7 * 24 * 60

class TokenService:
    def __init__(self):
        pass

    def create_access_token(self, data: TokenData) -> str:
        to_encode = data.model_dump().copy()
        expire = datetime.now(UTC) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        to_encode.update({
            "exp": expire
        })
        encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt

    def create_refresh_token(self, data: TokenData) -> str:
        to_encode = data.model_dump().copy()
        expire = datetime.now(UTC) + timedelta(minutes=REFRESH_TOKEN_EXPIRE_MINUTES)
        to_encode.update({
            "exp": expire
        })
        encoded_jwt = jwt.encode(to_encode, REFRESH_SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt

    def decode_access_token(self, token: str) -> TokenData:
        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            return TokenData(**data)
        except jwt.InvalidTokenError:
            raise InvalidAccessTokenError()
        except Exception:
            raise InvalidAccessTokenError()

    def decode_refresh_token(self, token: str) -> TokenData:
        try:
            data = jwt.decode(token, REFRESH_SECRET_KEY, algorithms=[ALGORITHM])
            return TokenData(**data)
        except jwt.InvalidTokenError:
            raise InvalidRefreshTokenError()
        except Exception:
            raise InvalidRefreshTokenError()

    def get_access_token_expiration(self) -> int:
        return ACCESS_TOKEN_EXPIRE_MINUTES * 60

    def get_refresh_token_expiration(self) -> int:
        return REFRESH_TOKEN_EXPIRE_MINUTES * 60