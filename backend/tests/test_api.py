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
