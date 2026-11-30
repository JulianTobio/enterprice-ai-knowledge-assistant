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

class AccessToken(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    mail: str
    name: str
    roles: List[str]

class AddRoleRequest(BaseModel):
    role_id: int