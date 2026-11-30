from typing import List

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
import app.models.db_models as models

class UserRolesRepository:
    def __init__(self, db_session: Session):
        self.db = db_session

    def add_user_role(self, user_id: int, role_id: int) -> None:
        db_entry = models.UserRole(
            user_id=user_id,
            role_id=role_id
        )
        
        try:
            self.db.add(db_entry)
            self.db.commit()
            self.db.refresh(db_entry)
        except IntegrityError:
            self.db.rollback()

        return

    def get_user_roles(self, user_id: int) -> List[int]:
        
        db_roles = self.db.query(models.UserRole).filter(models.UserRole.user_id == user_id).all()
        return [role.role_id for role in db_roles]

    def remove_user_role(self, user_id: int, role_id: int) -> None:

        db_role = self.db.query(models.UserRole).get((user_id, role_id))

        if (db_role is None):
            return

        self.db.delete(db_role)
        self.db.commit()

        return