import pytest
from password import  validate_password

def test_password():
    assert validate_password("password") == "Valid Password"
    assert validate_password("aitrich1") == "Valid Password"

def test_password_2():
    with pytest.raises(ValueError):
        validate_password("thrissu")


