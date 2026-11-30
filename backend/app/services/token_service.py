from datetime import UTC, datetime, timedelta
import jwt
from app.errors.account_errors import InvalidAccessTokenError
from app.schemas.account import TokenData

SECRET_KEY = "secret-key-for-jwt-testing-with-fastapi"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

class TokenService:
    def __init__(self):
        pass

    def create_access_token(self, data: TokenData) -> str:
        to_encode = data.model_dump().copy()
        expire = datetime.now(UTC) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt

    def decode_token(self, token: str) -> TokenData:
        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            return TokenData(**data)
        except jwt.InvalidTokenError:
            raise InvalidAccessTokenError()
        except Exception:
            raise InvalidAccessTokenError()