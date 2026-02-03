from fastapi import APIRouter, Depends
from app.database import get_db
from app.dependencies import get_current_user

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/history")
def get_prediction_history(current_user=Depends(get_current_user)):
    db = get_db()

    predictions = list(
        db["predictions"].find(
            {"email": current_user["email"]},
            {"_id": 0}
        )
    )

    return {
        "history": predictions
    }
