from student import find_highest, check_scholarship

def test_heighest():
    assert find_highest(80, 90, 70) == 90

def test_heighest2():
    assert find_highest(45, 60, 55) == 60

def test_heighest3():
    assert find_highest(95, 85, 100) == 100


def test_heck_scholarship():
    assert check_scholarship(95)=="Eligible"

def test_heck_scholarship2():
    assert check_scholarship(90)=="Eligible"

def test_heck_scholarship3():
    assert check_scholarship(85)=="Not Eligible"

def test_heck_scholarship4():
    assert check_scholarship(60)=="Not Eligible"
