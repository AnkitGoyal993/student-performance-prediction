from fastapi import FastAPI, Depends
from app.config import settings
from app.routes.auth import router as auth_router
from app.dependencies import get_current_user
from app.routes.predict import router as predict_router
from app.routes.dashboard import router as dashboard_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title=settings.APP_NAME)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict_router)

app.include_router(auth_router)


@app.get("/")
def root():
    return {"message": "Backend is running 🚀"}


@app.get("/dashboard")
def dashboard(current_user=Depends(get_current_user)):
    return {
        "message": "Welcome to dashboard",
        "email": current_user["email"]
    }
