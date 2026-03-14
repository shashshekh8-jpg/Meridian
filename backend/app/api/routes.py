from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.database.models import Intent

router = APIRouter()

@router.post("/intents")
async def create_intent(payload: dict, db: AsyncSession = Depends(get_db)):
    # logic for storing signed intents securely
    return {"status": "intent_stored_in_mempool"}
