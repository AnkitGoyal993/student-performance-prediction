from fastapi import APIRouter, Depends
from datetime import datetime
from app.database import get_db
from app.dependencies import get_current_user

router = APIRouter(prefix="/predict", tags=["Prediction"])

@router.post("/")
def predict(data: dict, current_user=Depends(get_current_user)):
    db = get_db()
    history = db["predictions"]

    # 🔮 dummy score (tumhara ML model yahan aayega)
    predicted_score = int(data.get("G1", 0) + data.get("G2", 0)) // 2

    history.insert_one({
        "user": current_user,
        "predicted_score": predicted_score,
        "created_at": datetime.utcnow()
    })

    return {"predicted_score": predicted_score}


@router.get("/history")
def get_history(current_user=Depends(get_current_user)):
    db = get_db()
    history = db["predictions"]

    records = history.find({"user": current_user})

    result = []
    for r in records:
        result.append({
            "id": str(r["_id"]),
            "predicted_score": int(r["predicted_score"]),
            "created_at": r["created_at"].isoformat()
        })

    return result
