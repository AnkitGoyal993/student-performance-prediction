from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr

from app.database import get_db
from app.security import verify_password, hash_password
from app.jwt import create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])


# ---------- LOGIN ----------
@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    db = get_db()
    users = db["users"]

    user = users.find_one({"email": form_data.username})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": user["email"]})

    return {
        "access_token": token,
        "token_type": "bearer"
    }


# ---------- SIGNUP ----------
class SignupRequest(BaseModel):
    email: EmailStr
    password: str


@router.post("/signup")
def signup(data: SignupRequest):
    db = get_db()
    users = db["users"]

    if users.find_one({"email": data.email}):
        raise HTTPException(status_code=400, detail="User already exists")

    users.insert_one({
        "email": data.email,
        "hashed_password": hash_password(data.password)
    })

    return {"message": "User created successfully"}
