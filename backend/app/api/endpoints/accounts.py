from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from app.schemas.account import TokenData, UserAccountResponse, CreateAccountRequest, TokenResponse, AddRoleRequest
from app.entities.accounts import AccountCreate
from app.services.accounts_service import AccountsService
from app.services.token_service import TokenService
from app.services.roles_service import RolesService
from app.services.user_roles_service import UserRolesService
from app.services.refresh_token_service import RefreshTokenService
from app.dependencies import get_accounts_service, get_refresh_token_service, get_token_service, get_roles_service, get_user_roles_service

router = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

AccountsServiceDep = Annotated[AccountsService, Depends(get_accounts_service)]
TokenServiceDep = Annotated[TokenService, Depends(get_token_service)]
RolesServiceDep = Annotated[RolesService, Depends(get_roles_service)]
UserRolesServiceDep = Annotated[UserRolesService, Depends(get_user_roles_service)]
UserRefreshTokenServiceDep = Annotated[RefreshTokenService, Depends(get_refresh_token_service)]

def get_data_from_access_token(
    token: Annotated[str, Depends(oauth2_scheme)],
    service: TokenServiceDep
    ) -> TokenData:
        token_data = service.decode_access_token(token)
        return token_data

def admin_only(token_data: TokenData = Depends(get_data_from_access_token)):
    if "admin" not in token_data.roles:
        raise HTTPException(status_code=403, detail="Access denied")
    return token_data

def get_data_from_refresh_token(
    token: Annotated[str, Depends(oauth2_scheme)],
    service: TokenServiceDep
    ) -> TokenData:
        token_data = service.decode_refresh_token(token)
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

@router.post("/token", status_code=status.HTTP_200_OK, response_model=TokenResponse)
async def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    accountService: AccountsServiceDep,
    roleService: RolesServiceDep,
    userRoleService: UserRolesServiceDep,
    tokenService: TokenServiceDep,
    refreshTokenService: UserRefreshTokenServiceDep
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

    refresh_token = tokenService.create_refresh_token(data=TokenData(
         name=user_account.name,
         mail=user_account.mail,
         roles=user_roles
    ))

    refreshTokenService.set_refresh_token(refresh_token=refresh_token, expiration_time=tokenService.get_refresh_token_expiration())

    return TokenResponse(
        access_token=access_token,
        access_token_expires_in=tokenService.get_access_token_expiration(),
        refresh_token=refresh_token,
        refresh_token_expires_in=tokenService.get_refresh_token_expiration(),
        token_type="bearer"
    )

@router.post("/refresh", status_code=status.HTTP_200_OK, response_model=TokenResponse)
async def refresh_token(
    token : Annotated[str, Depends(oauth2_scheme)],
    token_data: Annotated[TokenData, Depends(get_data_from_refresh_token)],
    tokenService: TokenServiceDep,
    refreshTokenService: UserRefreshTokenServiceDep
):
    
    # Check if the provided refresh token is valid
    if not refreshTokenService.is_refresh_token_valid(token):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )

    # Rotate the refresh token by deleting the old one and creating a new one
    refreshTokenService.delete_refresh_token(token)

    refresh_token = tokenService.create_refresh_token(data=token_data)

    refreshTokenService.set_refresh_token(refresh_token=refresh_token, expiration_time=tokenService.get_refresh_token_expiration())

    # Create a new access token
    access_token = tokenService.create_access_token(data=token_data)

    return TokenResponse(
        access_token=access_token,
        access_token_expires_in=tokenService.get_access_token_expiration(),
        refresh_token=refresh_token,
        refresh_token_expires_in=tokenService.get_refresh_token_expiration(),
        token_type="bearer"
    )

@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(
    token : Annotated[str, Depends(oauth2_scheme)],
    _: Annotated[TokenData, Depends(get_data_from_refresh_token)],
    refreshTokenService: UserRefreshTokenServiceDep
):
    
    refreshTokenService.delete_refresh_token(token)
    return 

@router.get("/users/me/", status_code=status.HTTP_200_OK, response_model=UserAccountResponse)
async def read_users_me(
    current_user: Annotated[TokenData, Depends(get_data_from_access_token)],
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
    userRoleService: UserRolesServiceDep,
    _: TokenData = Depends(admin_only)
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
    userRoleService: UserRolesServiceDep,
    _: TokenData = Depends(admin_only)
    ) -> None:

    user = accountService.get_user_account_id(user_id=user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user"
        )

    userRoleService.remove_role(user_id=user_id, role_id=role_id)

    return