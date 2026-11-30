from typing import List

from app.repositories.user_roles_repo import UserRolesRepository

class UserRolesService:
    def __init__(self, repository: UserRolesRepository):
        self.repository = repository

    def add_role(self, user_id: int, role_id: int) -> None:

        return self.repository.add_user_role(user_id=user_id, role_id=role_id)

    def remove_role(self, user_id: int, role_id: int) -> None:

        return self.repository.remove_user_role(user_id=user_id, role_id=role_id)

    def get_user_roles(self, user_id: int) -> List[int]:
    
        return self.repository.get_user_roles(user_id=user_id)