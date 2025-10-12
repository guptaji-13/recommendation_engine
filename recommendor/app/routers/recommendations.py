from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.services.recommender import RecommenderService
from typing import List


router = APIRouter(prefix="/recommendations", tags=["recommendations"])

@router.get("/{user_id}")
def get_recommendations(user_id: int, top_n: int = 10, db: Session = Depends(get_db)):
    service = RecommenderService(db)
    recs: List[int] = service.recommend(user_id, top_k=top_n)
    return {"user_id": user_id, "recommendations": recs}
