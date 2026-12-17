from student import calculate_total, calculate_average, calculate_result, get_student_name
import pytest

def test_calculate_total():
    assert calculate_total(80,90,70)==240

def test_calculate_average():
    assert calculate_average(80,90,70) == 80

def test_calculate_result():
    assert calculate_result(80,90,70) == "PASS"

def test_calculate_result2():
    assert calculate_result(70,45,35) == "PASS"

def test_calculate_result3():
    assert calculate_result(40,45,30) == "FAIL"

def test_calculate_result4():
    assert calculate_result(50,10,80) == "FAIL"

@pytest.fixture
def student_name():
    return "John"

@pytest.fixture
def student_list():
    return ["Sanju", "Akhil", "Nandana", "Mani"]

def test_student_name(student_name):
    assert get_student_name(student_name)  == "John"

def test_student_list(student_list):
    assert student_list[0] == "Sanju"
    