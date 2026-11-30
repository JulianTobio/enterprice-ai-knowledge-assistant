from pydantic import BaseModel, ConfigDict, AwareDatetime
from typing import Optional

class FileMetadataUpdateRequest(BaseModel):
    status: Optional[str] = None
    error: Optional[str] = None
    processed_at: AwareDatetime | None = None

class FileMetadataResponse(BaseModel):
    id: int
    file_name: str
    path: str
    status: str
    
    model_config = ConfigDict(from_attributes=True)

class FileMetadataListResponse(BaseModel):
    files: list[FileMetadataResponse]