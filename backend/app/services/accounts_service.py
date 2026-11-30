import bcrypt
import re
from app.repositories.accounts_repo import AccountsRepository, AccountCreate, UserAccount
from app.errors.account_errors import PasswordToShortError, UserAlreadyExistsError, InvalidEmailError, UserNotFoundError, InvalidPasswordError

class AccountsService:
    def __init__(self, repository: AccountsRepository):
        self.repository = repository

    def _hash_password(self, password: str) -> str:
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

    def _verify_password(self, plain_password: str, stored_hash: str) -> bool:
        password_bytes = plain_password.encode('utf-8')
        hash_bytes = stored_hash.encode('utf-8')
    
        return bcrypt.checkpw(password_bytes, hash_bytes)

    def _verity_email(self, email: str) -> bool:

        EMAIL_REGEX = r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
        
        if len(email) < 8:
            return False

        return bool(re.fullmatch(EMAIL_REGEX, email))

    def crate_account(self, account: AccountCreate, password: str) -> UserAccount:

        if (len(password) < 6):
            raise PasswordToShortError()

        if not self._verity_email(account.mail):
            raise InvalidEmailError()

        existing_user = self.repository.get_by_email(account.mail)
        if existing_user:
            raise UserAlreadyExistsError()

        password_hash = self._hash_password(password)

        return self.repository.create_account(account, password_hash)

    def login(self, email: str, password: str) -> UserAccount:

        user_account = self.repository.get_by_email(email)

        if not user_account:
            raise UserNotFoundError()

        if self._verify_password(password, user_account.password_hash):
            return user_account

        else:
            raise InvalidPasswordError()

    def get_user_account(self, email: str) -> UserAccount:
    
        user_account = self.repository.get_by_email(email)

        if not user_account:
            raise UserNotFoundError()

        return user_account

    def get_user_account_id(self, user_id: int) -> UserAccount:
        
        user_account = self.repository.get_by_id(user_id=user_id)

        if not user_account:
            raise UserNotFoundError()

        return user_account