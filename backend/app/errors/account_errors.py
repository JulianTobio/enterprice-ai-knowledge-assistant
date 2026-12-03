class AccountError(Exception):
    """Base exception for all account errors."""
    pass

class PasswordToShortError(AccountError):
    pass

class UserAlreadyExistsError(AccountError):
    pass

class InvalidEmailError(AccountError):
    pass

class UserNotFoundError(AccountError):
    pass

class InvalidPasswordError(AccountError):
    pass

class InvalidAccessTokenError(AccountError):
    pass

class InvalidRefreshTokenError(AccountError):
    pass

class AccessTokenError(AccountError):
    pass