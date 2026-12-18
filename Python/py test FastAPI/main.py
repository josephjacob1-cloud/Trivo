from fastapi import FastAPI 


app= FastAPI()
@app.get("/home")
def home():
    return {"message":"Hello"}

students = []
@app.post("/setStudents")
def setStudents(student:dict):
    students.append(student)
    return "successful"

@app.get("/getProduct")
def getProduct():
    return {"product": "Laptop", "price": 55000, "category": "Electronics"}

employess = []
@app.post("/setEmployees")
def setEmployees(emp:dict):
    employess.append(emp)
    return "Successfully Added"