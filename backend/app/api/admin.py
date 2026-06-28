from fastapi import APIRouter

router = APIRouter(
    prefix="/admin",
    tags=["Admin"],
)


@router.get("/")
async def admin_home():
    return {
        "message": "Admin API Working 🚀"
    }