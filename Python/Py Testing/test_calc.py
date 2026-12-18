from calc import add, subtract, multiply, divide, addParams, check_number, calculate_discount, celsius_to_fahrenheit
import pytest

from student import check_result, calculate_grade
from password import  validate_password

# def test_add():
#     assert add(2,3) == 5
#     assert add(550, 450) == 1000
#     assert add(24,8) == 32

# def test_subtract():
#     assert subtract(100,75) == 25
#     assert subtract(1654,1111) == 543 
#     assert subtract(8,3) ==5

# def test_multiply():
#     assert multiply(5,8) == 40
#     assert multiply(145,84) == 12180
#     assert multiply(10,5) == 50

# def test_divide():
#     assert divide(9,3)==3
#     with pytest.raises(ZeroDivisionError):
#         divide(12,0)
#     assert divide(150,5) == 30

@pytest.mark.parametrize("a, b, c",
                         [(5,6,11),
                          (150,250,400),
                          (1,2,3)])
def test_add_param(a,b, c):
    assert addParams(a,b) == c


@pytest.mark.parametrize("m, exp",[
    (90, "Pass"),
    (75, "Pass"),
    (50, "Pass"),
    (40, "Fail"),
    (20, "Fail")])
def test_check_result(m, exp):
    assert check_result(m)==exp

@pytest.mark.parametrize("mark, exp",[(92, "A"),
                                      (85, "B"),
                                      (72,"C"),
                                      (55,"D"),
                                      (35,"FAIL")])
def test_calculate_grade(mark, exp):
    assert calculate_grade(mark) == exp

@pytest.mark.parametrize("num, exp",[(2, "Even"),
                                     (25, "Odd"),
                                     (12154, "Even"),
                                     (19, "Odd")])
def test_check_number(num,exp):
    assert check_number(num) == exp

@pytest.mark.parametrize("a, exp",[(1020, 102),
                                   (5780, 578),
                                   (400, 20),
                                   (840,42)])
def test_calculate_discount(a,exp):
    assert calculate_discount(a) == exp

@pytest.mark.parametrize("pwd, exp",[("abc", False),
                                     ("abcd@123", True),
                                     ("Thrissur", True),
                                     ("Chennai", False),])
def test_validate_password(pwd, exp):
    assert validate_password(pwd) == exp

@pytest.mark.parametrize("c, expected", [(36,96.8),(44, 111.2),(4,39.2),(-3, 26.6)])
def test_celsius_to_fahrenheit(c, expected):
    assert celsius_to_fahrenheit(c) == expected