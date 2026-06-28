from fastapi import APIRouter

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


@router.get("/")
async def chat_home():
    return {
        "message": "AI Chat endpoint is ready 🚀"
    }