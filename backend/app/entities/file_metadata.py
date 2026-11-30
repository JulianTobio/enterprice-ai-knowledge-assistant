from dataclasses import dataclass, asdict
from datetime import datetime
from typing import Optional

@dataclass
class BaseFileMetadata:
    path: str
    file_name: str

    def to_dict(self) -> dict[str, any]:
        return asdict(self)

@dataclass
class FileMetadataCreate(BaseFileMetadata):
    status: str = "UPLOADED"

@dataclass
class FileMetadata(BaseFileMetadata):
    id: int
    status: str

@dataclass
class FileMetadataUpdate:
    status: Optional[str] = None
    error: Optional[str] = None
    processed_at: datetime | None = None

    def to_dict(self) -> dict[str, any]:
        return asdict(self)