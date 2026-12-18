import pytest

@pytest.fixture
def employee():
    data = {
        "name":"John",
        "age":20,
        "department":"Sales"
    }
    return data

