from dataclasses import dataclass

@dataclass
class ChatResponse:
    message_content: str
    message_role: str
    model: str

@dataclass
class SourceMetadata:
    file: str
    file_id: int
    page: int
    quote: str

@dataclass
class ChatRagResponse(ChatResponse):
    sources: list[SourceMetadata]