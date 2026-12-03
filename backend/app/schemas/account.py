from pydantic import BaseModel, ConfigDict
from typing import List, Optional

class BaseAccount(BaseModel):
    mail: str
    name: str
    lastname: str
    image: Optional[str] = None

class CreateAccountRequest(BaseAccount):
    password: str

class UserAccountResponse(BaseAccount):
    id: int

    model_config = ConfigDict(from_attributes=True)

class TokenResponse(BaseModel):
    access_token: str
    access_token_expires_in: int
    refresh_token: str
    refresh_token_expires_in: int
    token_type: str

class TokenData(BaseModel):
    mail: str
    name: str
    roles: List[str]

class AddRoleRequest(BaseModel):
    role_id: int