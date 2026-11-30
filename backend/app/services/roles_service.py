from typing import List

from app.repositories.roles_repo import RolesRepository
from app.entities.roles import Role

class RolesService:
    def __init__(self, repository: RolesRepository):
        self.repository = repository

    def create_role(self, name: str) -> Role:

        return self.repository.create(name)

    def get_roles(self, role_ids: List[int]) -> List[Role]:

        return self.repository.get(role_ids)

    def get_all_roles(self) -> List[Role]:
    
        return self.repository.get_all()

    def delete_role(self, role_id: int):

        return self.repository.delete(role_id)