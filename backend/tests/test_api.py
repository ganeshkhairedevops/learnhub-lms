from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_liveness():
    response = client.get("/health/live")
    assert response.status_code == 200
    assert response.json()["status"] == "alive"

def test_course_validation():
    response = client.post("/api/v1/courses", json={"title": "x"})
    assert response.status_code == 422

def test_course_creation():
    response = client.post(
        "/api/v1/courses",
        json={"title": "GitHub Actions Fundamentals", "description": "Learn CI/CD workflows"},
    )

    assert response.status_code == 201
    assert response.json()["title"] == "GitHub Actions Fundamentals"
