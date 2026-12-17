from student import calculate_grade


def test_calculate_gradeA():
    assert calculate_grade(95) == "A"

def test_calculate_gradeB():
    assert calculate_grade(85) == "B"

def test_calculate_gradeC():
    assert calculate_grade(75) == "C"

def test_calculate_gradeD():
    assert calculate_grade(60) == "D"

def test_calculate_gradeF():
    assert calculate_grade(40) == "FAIL"

