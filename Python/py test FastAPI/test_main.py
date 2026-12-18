from fastapi.testclient import TestClient
from main import app

client = TestClient(app)
def test_home():
    respose = client.get("/home")
    assert respose.status_code == 200
    assert respose.json()== {"message":"Hello"}

def test_setStudent():
    response = client.post("/setStudents", json={"name":"John","age":20, "course":"FS"})
    assert response.status_code == 200
    assert response.json()== "successful"

def test_getProduct():
    response = client.get("/getProduct")
    assert response.status_code == 200
    assert response.json() =={"product": "Laptop", "price": 55000, "category": "Electronics"}

def test_setEmployee():
    response = client.post("/setEmployees", json={"name": "Arun", "email": "arun@gmail.com", "department": "IT"})
    assert response.status_code == 200
    assert response.json() == "Successfully Added"