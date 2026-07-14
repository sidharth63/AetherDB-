from fastapi import APIRouter
from pydantic import BaseModel

from app.agents.db_agent import db_agent

router = APIRouter(prefix="/chat", tags=["AI Chat"])


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chat(request: ChatRequest):

    response = db_agent.chat(request.message)

    return {
        "response": response
    }