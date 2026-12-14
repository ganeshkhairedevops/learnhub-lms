# LearnHub LMS

A modular-monolith Learning Management System starter designed for:
1. Stage 1: Docker Compose on AWS EC2
2. Stage 2: Kubernetes on AWS (EKS)

## Stack
- React + Vite frontend
- FastAPI backend
- PostgreSQL
- Docker Compose
- GitHub Actions

## Quick start
1. Copy `.env.example` to `.env` and change the secrets.
2. Run: `docker compose up --build`
3. Frontend: http://localhost:8080
4. API docs: http://localhost:8000/docs
5. API health: http://localhost:8000/health/ready

The starter includes a basic course catalogue API and UI. Authentication, RBAC,
enrollment, lessons, tests, security scanning, and deployment are added in the
following project milestones.

## Local development
Backend:
```bash
cd backend
python -m venv .venv
# activate the virtual environment
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:
```bash
cd frontend
npm ci
npm run dev
```

## Architecture rules for the future Kubernetes migration
- Keep backend stateless.
- Configure services through environment variables.
- Persist PostgreSQL data in a named volume (local) and managed storage/RDS (production).
- Store uploaded files in S3, not inside the API container.
- Use immutable image tags and promote the same image between environments.
