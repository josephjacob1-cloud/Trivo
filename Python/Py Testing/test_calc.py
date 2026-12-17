from calc import add, subtract, multiply, divide
import pytest

def test_add():
    assert add(2,3) == 5
    assert add(550, 450) == 1000
    assert add(24,8) == 32

def test_subtract():
    assert subtract(100,75) == 25
    assert subtract(1654,1111) == 543 
    assert subtract(8,3) ==5

def test_multiply():
    assert multiply(5,8) == 40
    assert multiply(145,84) == 12180
    assert multiply(10,5) == 50

def test_divide():
    assert divide(9,3)==3
    with pytest.raises(ZeroDivisionError):
        divide(12,0)
    assert divide(150,5) == 30