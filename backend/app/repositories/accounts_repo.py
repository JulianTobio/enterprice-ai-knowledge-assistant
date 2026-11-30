from sqlalchemy.orm import Session
import app.models.db_models as models
from app.entities.accounts import AccountCreate, UserAccount

class AccountsRepository:
    def __init__(self, db_session: Session):
        self.db = db_session

    def create_account(self, account: AccountCreate, password_hash: str) -> UserAccount:

        db_account = models.Account(**account.to_dict())
        db_account.password_hash = password_hash
        self.db.add(db_account)
        self.db.commit()
        self.db.refresh(db_account)

        return db_account

    def get_by_email(self, email: str) -> UserAccount | None:

        db_account = self.db.query(models.Account).filter(models.Account.mail == email).first()
        
        return db_account

    def get_by_id(self, user_id: int) -> UserAccount | None:
    
        db_account = self.db.query(models.Account).filter(models.Account.id == user_id).first()
        
        return db_account