def calculate_total(m,e,c):
    # m = int(input('Enter Mathmatics mark : '))
    # e = int(input('Enter English mark : '))
    # c = int(input('Enter Computer mark : '))
    return m + e + c

def calculate_average(m,e,c):
    marks = calculate_total(m,e,c)
    return marks / 3

def calculate_result(m,e,c):
    avaerage = calculate_average(m,e,c)
    if avaerage >=50:
        return "PASS"
    else:
        return "FAIL"

def calculate_grade(mark):
    grade = ""
    if mark >=90:
        grade = "A"
    elif mark >=80:
        grade = "B"
    elif mark >=70:
        grade = "C"
    elif mark >= 50:
        grade = "D"
    else:
        grade = "FAIL"
    return grade


def find_highest(a,b,c):
   return max(a,b,c)


def check_scholarship(avg):
    if avg >= 90:
        return "Eligible"
    else:
        return "Not Eligible"

def get_student_name(name):
    return name

def check_age(age):
    if age >= 18:
        return "Eligible"
    return "Not Eligible"

def check_result(mark):
    if mark >=50:
        return "Pass"
    return "Fail"