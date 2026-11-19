from pydantic import BaseModel

class SourceMetadata(BaseModel):
    file: str
    file_id: int
    page: int
    quote: str

class ChatResponse(BaseModel):
    message: str
    model: str

class ChatRagResponse(ChatResponse):
    sources: list[SourceMetadata]