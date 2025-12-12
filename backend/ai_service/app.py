from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib

app = FastAPI()

# ⭐ ALLOW EVERYTHING (FIXES OPTIONS 405 ERROR)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"],
)

# Load model & vectorizer
model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

@app.get("/")
def root():
    return {"message": "AI Service Running"}

@app.post("/score")
def get_score(data: dict):
    text = data["description"]
    X = vectorizer.transform([text])
    score = model.predict_proba(X)[0][1] * 100
    return {"aiScore": round(score, 2)}
