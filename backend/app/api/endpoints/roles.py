from fastapi import APIRouter, Depends, status
from app.schemas.role import RoleCreateRequest, RoleResponse, RoleListResponse
from app.services.roles_service import RolesService
from app.dependencies import get_roles_service

router = APIRouter()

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