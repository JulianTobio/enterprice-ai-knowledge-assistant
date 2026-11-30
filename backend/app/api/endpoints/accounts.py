from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from app.schemas.account import TokenData, UserAccountResponse, CreateAccountRequest, AccessToken, AddRoleRequest
from app.entities.accounts import AccountCreate
from app.services.accounts_service import AccountsService
from app.services.token_service import TokenService
from app.services.roles_service import RolesService
from app.services.user_roles_service import UserRolesService
from app.dependencies import get_accounts_service, get_token_service, get_roles_service, get_user_roles_service

router = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

AccountsServiceDep = Annotated[AccountsService, Depends(get_accounts_service)]
TokenServiceDep = Annotated[TokenService, Depends(get_token_service)]
RolesServiceDep = Annotated[RolesService, Depends(get_roles_service)]
UserRolesServiceDep = Annotated[UserRolesService, Depends(get_user_roles_service)]

def get_data_from_token(
    token: Annotated[str, Depends(oauth2_scheme)],
    service: TokenServiceDep
    ) -> TokenData:
        token_data = service.decode_token(token)
        return token_data

@router.post("/register", status_code=status.HTTP_201_CREATED, response_model=UserAccountResponse)
async def register(
    account: CreateAccountRequest,
    service: AccountsServiceDep
):
    user_create_account = AccountCreate(
        name=account.name,
        mail=account.mail,
        lastname=account.lastname,
        image=account.image
    )
    user_account = service.crate_account(account=user_create_account, password=account.password)
    
    return UserAccountResponse.model_validate(user_account)

@router.post("/token", status_code=status.HTTP_200_OK, response_model=AccessToken)
async def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    accountService: AccountsServiceDep,
    roleService: RolesServiceDep,
    userRoleService: UserRolesServiceDep,
    tokenService: TokenServiceDep
):
    user_account = accountService.login(email=form_data.username, password=form_data.password)
    roles_ids = userRoleService.get_user_roles(user_id=user_account.id)
    roles = roleService.get_roles(role_ids=roles_ids)
    user_roles = [role.name for role in roles]
    access_token = tokenService.create_access_token(data=TokenData(
         name=user_account.name,
         mail=user_account.mail,
         roles=user_roles
    ))
    
    return AccessToken(
        access_token=access_token,
        token_type="bearer"
    )

@router.get("/users/me/", status_code=status.HTTP_200_OK, response_model=UserAccountResponse)
async def read_users_me(
    current_user: Annotated[TokenData, Depends(get_data_from_token)],
    service: AccountsServiceDep
) -> UserAccountResponse:
    user_account = service.get_user_account(current_user.mail)
    
    return UserAccountResponse.model_validate(user_account)

@router.put("/users/{user_id}/roles", status_code=status.HTTP_204_NO_CONTENT)
async def add_user_role(
    user_id: int,
    request: AddRoleRequest,
    accountService: AccountsServiceDep,
    roleService: RolesServiceDep,
    userRoleService: UserRolesServiceDep
    ) -> None:
    
    user = accountService.get_user_account_id(user_id=user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user"
        )
    
    roles = roleService.get_roles([request.role_id])
    if len(roles) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Role not found"
        )
    
    userRoleService.add_role(user_id=user_id, role_id=request.role_id)
    
    return

@router.delete("/users/{user_id}/roles", status_code=status.HTTP_204_NO_CONTENT)
async def remove_role(
    user_id: int,
    role_id: int,
    accountService: AccountsServiceDep,
    userRoleService: UserRolesServiceDep
    ) -> None:

    user = accountService.get_user_account_id(user_id=user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user"
        )

    userRoleService.remove_role(user_id=user_id, role_id=role_id)

    return