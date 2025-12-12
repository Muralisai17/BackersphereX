# backend/ai_service/model.py

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import joblib

# =====================================
# 1) HIGH QUALITY TRAINING DATASET
# =====================================

data = {
    "text": [

        # ===== GOOD PROJECTS (20) =====
        "AI-powered drone for solar panel inspection with detailed hardware, software plan and market validation.",
        "Renewable energy storage system using lithium batteries with a clear business model and prototype timeline.",
        "Machine learning model for detecting crop diseases using image data collected from farms.",
        "Smart irrigation system using IoT sensors and predictive analytics to reduce water waste.",
        "Fully autonomous delivery robot with computer vision and obstacle avoidance.",
        "Mobile telemedicine app with integrated video consultation, prescription upload, and digital health records.",
        "Electric vehicle battery optimization platform with BMS integration and real-world testing.",
        "SaaS payroll automation tool with onboarding, compliance and analytics dashboard.",
        "Wearable heart monitoring device with ECG tracking and Bluetooth sync.",
        "Blockchain-based supply chain system with track and trace capabilities.",
        "AI chatbot for customer service with NLP and multilingual support.",
        "Drone-based forest fire detection system with heat signatures and real-time alerting.",
        "AI-powered resume ranking tool for HR teams with explainability features.",
        "Smart home security camera with face recognition and cloud storage.",
        "E-commerce platform for local artisans with payment gateway integration.",
        "Vertical farming module with LED optimization, automated nutrient feeding.",
        "Water purification device using UV and activated carbon with certification-ready design.",
        "3D printing service for customized medical prosthetics with digital scanning.",
        "Financial analytics tool predicting stock volatility using ML and sentiment analysis.",
        "Voice assistant for the visually impaired with navigation support.",

        # ===== BAD PROJECTS (20) =====
        "This is a simple idea without details.",
        "I want to make an app but nothing is clear about it.",
        "Just a project with no explanation and not enough information.",
        "A business concept with no market research or technical plan.",
        "Something related to solar but not sure what exactly.",
        "A device that helps people but no description how it works.",
        "Want to build AI but no data or model explanation provided.",
        "A robot that does things automatically but unclear how.",
        "An app that helps students but no features or design shared.",
        "Idea not complete and needs more information.",
        "A concept that is difficult to understand due to lack of detail.",
        "A product that solves a problem but explanation is weak.",
        "Proposal has insufficient details to evaluate feasibility.",
        "Idea is unclear, missing technical depth and roadmap.",
        "Low quality explanation and lacks direction.",
        "Unclear purpose and missing important components.",
        "Description too short and vague for evaluation.",
        "Project seems unrealistic without supporting details.",
        "Nothing unique or innovative described clearly.",
        "Plan is incomplete and poorly structured.",
    ],

    "label": [
        1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,   # 20 GOOD
        0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0    # 20 BAD
    ]
}

df = pd.DataFrame(data)

# =====================================
# 2) TF-IDF VECTORIZATION (IMPROVED)
# =====================================

vectorizer = TfidfVectorizer(
    ngram_range=(1, 2),      # uni-grams + bi-grams
    max_features=6000,
    min_df=1,
    stop_words="english"
)

X = vectorizer.fit_transform(df["text"])
y = df["label"]

# =====================================
# 3) LOGISTIC MODEL (BETTER SETTINGS)
# =====================================

model = LogisticRegression(max_iter=2000, class_weight="balanced")
model.fit(X, y)

# Save both model and vectorizer
joblib.dump(model, "model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")

print("🔥 Model trained SUCCESSFULLY with high quality dataset!")
