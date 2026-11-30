from dataclasses import asdict, dataclass

@dataclass
class BaseAccount:
    mail: str
    name: str
    lastname: str
    image: str | None

    def to_dict(self) -> dict[str, any]:
        return asdict(self)

@dataclass
class AccountCreate(BaseAccount):
    pass

@dataclass
class UserAccount(BaseAccount):
    id: int
    password_hash: str