from fastapi import APIRouter

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.get("/")
async def auth_home():
    return {
        "message": "Authentication API Working 🚀"
    }