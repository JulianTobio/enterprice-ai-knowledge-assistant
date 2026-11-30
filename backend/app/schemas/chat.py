from pydantic import BaseModel, ConfigDict

class ChatRequest(BaseModel):
    message: str

class SourceMetadata(BaseModel):
    file: str
    file_id: int
    page: int
    quote: str

    model_config = ConfigDict(from_attributes=True)

class ChatResponse(BaseModel):
    message: str
    model: str

class ChatRagResponse(ChatResponse):
    sources: list[SourceMetadata]