from fastapi import APIRouter
from app.core.config import API_PREFIX
from app.api.endpoints import health, chat, files, accounts, roles

router = APIRouter()
router.include_router(health.router, tags=["health"])
router.include_router(chat.router, tags=["chat"], prefix=f"{API_PREFIX}/chat")
router.include_router(files.router, tags=["files"], prefix=f"{API_PREFIX}/files")
router.include_router(accounts.router, tags=["accounts"], prefix=f"{API_PREFIX}/accounts")
router.include_router(roles.router, tags=["roles"], prefix=f"{API_PREFIX}/roles")