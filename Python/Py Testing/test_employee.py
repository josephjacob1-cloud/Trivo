from employee import employee
import pytest

@pytest.fixture
def employee_data():
     return {
            "name":"John",
            "age":20,
            "department":"sales"
        }

def test_employee_name(employee_data):
     assert employee(employee_data["name"]) == "John"
     assert employee(employee_data["age"]) == 20

def test_employee_department(employee_data):
     assert employee(employee_data["department"]) == "sales"

@pytest.fixture
def product_data():
     return {
          "name":"iPhone",
          "price":75000
     }

def test_product_name(product_data):
     assert product_data["name"] == "iPhone"
     assert product_data["price"] == 75000