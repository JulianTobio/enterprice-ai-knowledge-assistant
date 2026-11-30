from typing import List

from sqlalchemy.orm import Session
from sqlalchemy import select
from app.entities.roles import Role
import app.models.db_models as models

class RolesRepository:
    def __init__(self, db_session: Session):
        self.db = db_session

    def create(self, name:str) -> Role:

        db_role = models.Role(name=name)
        self.db.add(db_role)
        self.db.commit()
        self.db.refresh(db_role)

        return db_role

    def get(self, role_ids: List[int]) -> List[Role]:

        stmt = select(models.Role).where(models.Role.id.in_(role_ids))
        db_roles = self.db.scalars(stmt).all()
        
        return list(db_roles)

    def get_all(self) -> List[Role]:
    
        db_roles = self.db.query(models.Role).all()
        
        return db_roles

    def delete(self, role_id: int):

        db_role = self.db.query(models.Role).filter(models.Role.id == role_id)

        if (db_role is None):
            return

        self.db.delete(db_role)
        self.db.commit()

        return