# 🎓 Student Performance Prediction System

A full-stack machine learning web application that predicts a student’s final academic performance based on demographic, academic, and lifestyle factors.

---

## 🚀 Features

- 🔐 User Authentication (Sign Up / Sign In using JWT)
- 🧠 ML-based Student Performance Prediction
- 📊 Personalized Dashboard with Prediction History
- 🔄 Secure Frontend ↔ Backend Communication
- 📈 Real-time Prediction Results

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

### Backend
- FastAPI
- JWT Authentication
- MongoDB
- Passlib (Password Hashing)

### Machine Learning
- Scikit-learn
- Regression Model (trained on student performance dataset)
- Joblib for model persistence

---

## 📂 Project Structure

student-performance-prediction/
│
├── frontend/
│ ├── app/
│ ├── components/
│ ├── lib/
│ └── package.json
│
├── backend/
│ ├── app/
│ │ ├── routes/
│ │ ├── security.py
│ │ ├── jwt.py
│ │ ├── ml_model.py
│ │ └── main.py
│ └── requirements.txt
│
├── .gitignore
└── README.md


---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/student-performance-prediction.git
cd student-performance-prediction

2️⃣ Backend Setup (FastAPI)
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux

pip install -r requirements.txt
uvicorn app.main:app --reload


Backend will run at:

http://127.0.0.1:8000

3️⃣ Frontend Setup (Next.js)
cd frontend
npm install
npm run dev


Frontend will run at:

http://localhost:3000

🔐 Authentication Flow

User signs up → credentials stored securely

User logs in → JWT token generated

Token is required for:

Prediction

Dashboard history

📊 Prediction Workflow

User fills multi-step prediction form

Data sent securely to backend

ML model predicts final score

Result saved and shown in dashboard

🧾 Dashboard Features

Total predictions

Average predicted score

Best score

Complete prediction history (user-specific)

📌 Future Improvements

Data visualization charts

Model comparison

Deployment (Vercel + Render)

👩‍💻 Author

Sneha
Engineering Student
Machine Learning & Full-Stack Development Enthusiast

⭐ If you like this project, give it a star!

---# student-performance-prediction
