from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from app.schemas.account import TokenData
from app.schemas.role import RoleCreateRequest, RoleResponse, RoleListResponse
from app.services.roles_service import RolesService
from app.dependencies import get_roles_service, get_token_service
from app.services.token_service import TokenService

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_data_from_access_token(
    token: Annotated[str, Depends(oauth2_scheme)],
    service: Annotated[TokenService, Depends(get_token_service)]
    ) -> TokenData:
        token_data = service.decode_access_token(token)
        return token_data

def admin_only(token_data: TokenData = Depends(get_data_from_access_token)):
    if "admin" not in token_data.roles:
        raise HTTPException(status_code=403, detail="Access denied")
    return token_data

router = APIRouter(
    dependencies=[Depends(admin_only)]
)

@router.post("/", status_code=status.HTTP_201_CREATED, response_model=RoleResponse)
async def create(
    request: RoleCreateRequest,
    service: RolesService = Depends(get_roles_service)
):
    role = service.create_role(name=request.name)
    return RoleResponse.model_validate(role)

@router.get("/", status_code=status.HTTP_200_OK)
async def get_all(
    service: RolesService = Depends(get_roles_service)
):
    roles = service.get_all_roles()
    return RoleListResponse(
        roles=[RoleResponse.model_validate(role) for role in roles]
    )