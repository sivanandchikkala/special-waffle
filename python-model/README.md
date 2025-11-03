# Python Model Serving (FastAPI)

Run locally:
```
cd python-model
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

POST /predict with JSON:
{
  "features": [0.1, 0.2, 0.3, 0.4, 0.5]
}
