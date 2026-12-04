from redis import Redis
import hashlib

class RefreshTokenService:
    def __init__(self, db: Redis):
        self.db = db

    def get_session_key(self, token_hash: str) -> str:
        return f"session:{token_hash}"

    def set_refresh_token(self, refresh_token: str, expiration_time: int):
        token_hash = hashlib.sha256(refresh_token.encode("utf-8")).hexdigest()
        self.db.setex(self.get_session_key(token_hash), expiration_time, "true")

    def is_refresh_token_valid(self, refresh_token: str) -> bool:
        token_hash = hashlib.sha256(refresh_token.encode("utf-8")).hexdigest()
        session_key = self.get_session_key(token_hash)
        return self.db.exists(session_key) == 1

    def delete_refresh_token(self, refresh_token: str) -> int:
        token_hash = hashlib.sha256(refresh_token.encode("utf-8")).hexdigest()
        session_key = self.get_session_key(token_hash)
        return self.db.delete(session_key)