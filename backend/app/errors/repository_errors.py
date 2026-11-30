class RepositoryError(Exception):
    """Base exception for all data access errors."""
    pass

class EntityNotFoundError(RepositoryError):
    pass

class CreateEntityError(RepositoryError):
    pass