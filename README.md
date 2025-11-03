# SmartCity Full Backend Bundle (Option A, Local + Docker Compose)

This archive contains a runnable local scaffold for the Smart City project:
- Java Spring Boot microservice (java-core)
- Python FastAPI model serving (python-model)
- Python ETL worker (python-etl)
- Docker Compose to run PostgreSQL + Java + Python locally
- Helm chart and Terraform skeletons
- GitHub Actions CI skeleton
- Postman collection for basic API calls

How to run locally:
1. Ensure Docker & Docker Compose are installed.
2. From the project root, run:
   ```
   docker compose up --build
   ```
3. Endpoints:
   - Java health: http://localhost:8080/health
   - Python health: http://localhost:8000/health
   - Predict: POST http://localhost:8000/predict

Notes:
- The Python model is a demo RandomForest saved at python-model/model/model.pkl.
- Replace dummy logic with real production code, secure secrets, and integrate with AWS infra as required.


## Frontend
- `frontend/` contains a Vite + React app that proxies /api -> Java and /model -> Python.
