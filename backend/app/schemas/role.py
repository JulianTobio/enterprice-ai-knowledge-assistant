from pydantic import BaseModel, ConfigDict

class RoleCreateRequest(BaseModel):
    name: str

class RoleResponse(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)

class RoleListResponse(BaseModel):
    roles: list[RoleResponse]