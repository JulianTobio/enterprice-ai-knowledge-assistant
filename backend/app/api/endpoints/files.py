from fastapi import APIRouter, File, UploadFile, status, Depends
from fastapi.responses import FileResponse
from app.dependencies import get_file_service, get_queue_service
from app.services.file_service import FileService
from app.services.queue_service import QueueService
from app.schemas.file_metadata import FileMetadataUpdateRequest, FileMetadataResponse, FileMetadataListResponse
from app.entities.file_metadata import FileMetadataUpdate

router = APIRouter()

@router.post("/upload", status_code=status.HTTP_201_CREATED, response_model=FileMetadataResponse)
async def upload_document(
    file: UploadFile = File(...),
    service: FileService = Depends(get_file_service),
    queue: QueueService = Depends(get_queue_service)
):
    metadata = await service.save_file(file)
    queue.queue_file_embedding(file_name=metadata.file_name, file_path=metadata.path, file_id=metadata.id)
    return FileMetadataResponse.model_validate(metadata)

@router.get("/download", status_code=status.HTTP_200_OK, response_model=None)
async def download_document(
    file_id: int,
    service: FileService = Depends(get_file_service)
):
    metadata = await service.get_file(file_id=file_id)
    
    return FileResponse(
        path=metadata.path,
        media_type="application/pdf",
        filename=metadata.file_name
    )
    

@router.get("/", status_code=status.HTTP_200_OK, response_model=None)
async def list_documents(
    service: FileService = Depends(get_file_service)
):
    files = await service.list_files()
    return FileMetadataListResponse(files=[ FileMetadataResponse.model_validate(file) for file in files ])

@router.patch("/file/{item_id}/", status_code=status.HTTP_200_OK, response_model=FileMetadataResponse)
async def update_status(
    item_id: int,
    updated_metadata: FileMetadataUpdateRequest,
    service: FileService = Depends(get_file_service)
    ):
    response = await service.update_file_metadata(item_id, FileMetadataUpdate(**updated_metadata.model_dump()))
    return FileMetadataResponse.model_validate(response)