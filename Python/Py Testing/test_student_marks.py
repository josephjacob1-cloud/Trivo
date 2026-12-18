
import pytest
from student import check_age


@pytest.fixture
def get_student_marks():
    return [84,95,75,89,92]

def test_student_total_number_marks(get_student_marks):
    assert len(get_student_marks) == 5

def test_student_heighest_mark(get_student_marks):
    assert max(get_student_marks) == 95

def test_student_mark_gr_0(get_student_marks):
    result = True
    for m in get_student_marks:
        if m <= 0:
            result = False
    assert result == True


def test_check_age():
    assert check_age(18) == "Eligible"

def test_check_age2():
    assert check_age(30) == "Eligible"

def test_check_age3():
    assert check_age(17) == "Not Eligible"

def test_check_age4():
    assert check_age(8) == "Not Eligible"