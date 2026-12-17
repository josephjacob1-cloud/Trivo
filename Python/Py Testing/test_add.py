from add import add, average, divide
import pytest



def test_add():
    assert add(4,8,1,2,3) == 18

def test_average():
    assert average(80,90,99,51,90) == 82

def test_divide():
    with pytest.raises(ZeroDivisionError):
        divide(10,0)