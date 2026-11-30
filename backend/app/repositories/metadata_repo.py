from typing import List

from app.repositories.metadata_base import MetadataBase
from app.entities.file_metadata import FileMetadata, FileMetadataCreate, FileMetadataUpdate
from app.errors.repository_errors import EntityNotFoundError
from sqlalchemy.orm import Session
import app.models.db_models as models

class MetadataRepository(MetadataBase):
    def __init__(self, db_session: Session):
        self.db = db_session

    def create_metadata(self, metadata: FileMetadataCreate) -> FileMetadata:
        
        db_metadata = models.FileMetadata(**metadata.to_dict())
        self.db.add(db_metadata)
        self.db.commit()
        self.db.refresh(db_metadata)

        return db_metadata
    
    def get_file_metadata(self, id: int) -> FileMetadata:
        
        metadata = self.db.query(models.FileMetadata).filter(models.FileMetadata.id == id).first()

        if (metadata is None):
            raise EntityNotFoundError()
        
        return metadata

    def get_all_files(self) -> List[FileMetadata]:
        
        metadatas = self.db.query(models.FileMetadata).all()
        
        return metadatas

    def update_metadata(self, id: int, updated_metadata: FileMetadataUpdate) -> FileMetadata:
        
        # Get current file metadata
        db_metadata = self.db.query(models.FileMetadata).filter(models.FileMetadata.id == id).first()

        if db_metadata is None:
            raise EntityNotFoundError()

        update_metadata = updated_metadata.to_dict()
        for key, value in update_metadata.items():
            if value:
                setattr(db_metadata, key, value)
        
        self.db.commit()
        self.db.refresh(db_metadata)
        
        return db_metadata