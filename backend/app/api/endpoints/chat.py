from fastapi import APIRouter, status, Depends
from app.dependencies import get_chat_service
from app.services.chat_service import ChatService
from app.schemas.chat import ChatResponse, ChatRagResponse, ChatRequest, SourceMetadata

router = APIRouter()

@router.post("/", response_model=ChatResponse, status_code=status.HTTP_200_OK)
async def chat_endpoint(payload: ChatRequest, service: ChatService = Depends(get_chat_service)):

    response = await service.chat(prompt=payload.message)
    return ChatResponse(
        message=response.message_content,
        model=response.model
    )

@router.post("/rag", response_model=ChatRagResponse, status_code=status.HTTP_200_OK)
async def chat_endpoint(payload: ChatRequest, service: ChatService = Depends(get_chat_service)):

    response = await service.rag_chat(prompt=payload.message)
    return ChatRagResponse(
        message=response.message_content,
        model=response.model,
        sources=[SourceMetadata.model_validate(source) for source in response.sources ]
    )