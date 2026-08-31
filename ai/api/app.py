import os
import re
import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="SOLUTIONHUB AI - Custom ML Classifier API", version="1.0.0")

# Global model and vectorizer variables
classifier = None
vectorizer = None

def clean_text(text: str) -> str:
    if not isinstance(text, str):
        return ""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

class PredictRequest(BaseModel):
    text: str

class PredictResponse(BaseModel):
    category: str
    confidence: float
    all_probabilities: dict

@app.on_event("startup")
def load_artifacts():
    global classifier, vectorizer
    model_path = os.path.join("ai", "model", "classifier.pkl")
    vectorizer_path = os.path.join("ai", "model", "vectorizer.pkl")

    if not os.path.exists(model_path) or not os.path.exists(vectorizer_path):
        # Fallback path check
        model_path = os.path.join("model", "classifier.pkl")
        vectorizer_path = os.path.join("model", "vectorizer.pkl")

    try:
        classifier = joblib.load(model_path)
        vectorizer = joblib.load(vectorizer_path)
        print("ML Classifier and Vectorizer loaded successfully.")
    except Exception as e:
        print(f"Error loading model artifacts: {e}")

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "SOLUTIONHUB AI Custom ML Service",
        "model_loaded": classifier is not None,
        "algorithm": "TF-IDF + SGD Log-Loss Classifier",
        "categories_count": 13
    }

@app.post("/predict", response_model=PredictResponse)
def predict_category(request: PredictRequest):
    if classifier is None or vectorizer is None:
        raise HTTPException(status_code=500, detail="ML Model not loaded.")

    if not request.text or not request.text.strip():
        raise HTTPException(status_code=400, detail="Input text cannot be empty.")

    cleaned = clean_text(request.text)
    vectorized = vectorizer.transform([cleaned])

    probabilities = classifier.predict_proba(vectorized)[0]
    classes = classifier.classes_

    best_idx = np.argmax(probabilities)
    predicted_category = str(classes[best_idx])
    confidence = float(probabilities[best_idx])

    prob_dict = {str(classes[i]): round(float(probabilities[i]), 4) for i in range(len(classes))}

    return PredictResponse(
        category=predicted_category,
        confidence=round(confidence, 4),
        all_probabilities=prob_dict
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
