from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from typing import List

app = FastAPI(title="SmartCity Model Serving")

class PredictRequest(BaseModel):
    features: List[float]

model = None

@app.on_event("startup")
def load_model():
    global model
    try:
        model = joblib.load("model/model.pkl")
        print("Model loaded.")
    except Exception as e:
        print("Model not found; inference will return dummy responses.", e)
        model = None

@app.get("/health")
def health():
    return {"status": "UP", "service": "python-model"}

@app.post("/predict")
def predict(req: PredictRequest):
    if model is None:
        return {"prediction": sum(req.features)/len(req.features)}
    arr = np.array(req.features).reshape(1, -1)
    pred = model.predict(arr).tolist()
    return {"prediction": pred}
