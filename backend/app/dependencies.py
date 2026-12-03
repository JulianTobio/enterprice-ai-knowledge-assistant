from fastapi import Depends
from sqlalchemy.orm import Session
from rq import Queue
from chromadb import Collection

from app.services.chat_service import ChatService
from app.services.file_service import FileService
from app.services.queue_service import QueueService
from app.services.accounts_service import AccountsService
from app.services.roles_service import RolesService
from app.services.token_service import TokenService
from app.services.user_roles_service import UserRolesService
from app.services.refresh_token_service import RefreshTokenService
from app.repositories.metadata_base import MetadataBase
from app.repositories.metadata_repo import MetadataRepository
from app.repositories.accounts_repo import AccountsRepository
from app.repositories.roles_repo import RolesRepository
from app.repositories.user_roles_repo import UserRolesRepository
from app.db.database import get_db
from app.db.redis import get_queue, get_redis

from shared.repositories.llm_base import BaseLLMRepository
from shared.dependencies import get_llm_repository
from shared.db.chromadb import get_collection


def get_chat_service(
        llm_repo: BaseLLMRepository = Depends(get_llm_repository),
        collection: Collection = Depends(get_collection)) -> ChatService:
    """
    Dependency to get the ChatService instance.
    It depends on the LLM repository and Chroma Collection.
    """
    return ChatService(llm_repository=llm_repo, chroma_collection=collection)

def get_metadata_repository(session: Session = Depends(get_db)) -> MetadataBase:
    """
    Dependency to get the metadata repository instance.
    This can be extended to support different db backends in the future.
    It depends on the database session
    """
    return MetadataRepository(db_session=session)

def get_queue_service(db_queue: Queue = Depends(get_queue)) -> QueueService:
    return QueueService(queue=db_queue)

def get_refresh_token_service(redis_db = Depends(get_redis)) -> RefreshTokenService:
    """
    Dependency to get the refresh token service instance.
    It depends on the Redis database connection.
    """
    return RefreshTokenService(db=redis_db)

def get_file_service(metadata_repo: MetadataBase = Depends(get_metadata_repository)) -> "FileService":
    """
    Dependency to get the file service instance.
    It depends on the metadata repository
    """
    return FileService(metadata_repository=metadata_repo)

def get_accounts_repo(session: Session = Depends(get_db)) -> AccountsRepository:
    """
    Dependency to get the accounts repository instance.
    It depends on the database session
    """
    return AccountsRepository(db_session=session)

def get_accounts_service(repo: AccountsRepository = Depends(get_accounts_repo)) -> AccountsService:
    """
    Dependency to get the accounts service instance.
    It depends on the accounts repository
    """
    return AccountsService(repository=repo)

def get_roles_repo(session: Session = Depends(get_db)) -> RolesRepository:
    """
    Dependency to get the roles repository instance.
    It depends on the database session
    """
    return RolesRepository(db_session=session)

def get_roles_service(repo: RolesRepository = Depends(get_roles_repo)) -> RolesService:
    """
    Dependency to get the roles service instance.
    It depends on the roles repository
    """
    return RolesService(repository=repo)

def get_token_service() -> TokenService:
    """
    Dependency to get the token service instance.
    """
    return TokenService()

def get_user_roles_repo(session: Session = Depends(get_db)) -> UserRolesRepository:
    """
    Dependency to get the user roles repository instance.
    It depends on the database session
    """
    return UserRolesRepository(db_session=session)

def get_user_roles_service(repo: UserRolesRepository = Depends(get_user_roles_repo)) -> UserRolesService:
    """
    Dependency to get the user roles service instance.
    It depends on the roles repository
    """
    return UserRolesService(repository=repo)