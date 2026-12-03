from typing import Annotated

from fastapi import APIRouter, status, Depends
from app.schemas.account import TokenData
from fastapi.security import OAuth2PasswordBearer
from app.schemas.account import TokenData
from app.dependencies import get_chat_service, get_token_service
from app.services.chat_service import ChatService
from app.schemas.chat import ChatResponse, ChatRagResponse, ChatRequest, SourceMetadata
from app.services.token_service import TokenService

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_data_from_access_token(
    token: Annotated[str, Depends(oauth2_scheme)],
    service: Annotated[TokenService, Depends(get_token_service)]
    ) -> TokenData:
        token_data = service.decode_access_token(token)
        return token_data

router = APIRouter(
    dependencies=[Depends(get_data_from_access_token)],
)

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