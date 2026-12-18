def add(a,b):
    return a+b

def addParams(a,b):
    return a+b

def subtract(a,b):
    return a-b

def multiply(a,b):
    return a*b

def divide(a,b):
    return a/b

def check_number(number):
    if number % 2 ==0:
        return "Even"
    return "Odd"

def calculate_discount(price):
    if price >= 1000:
        return price*10/100
    return price*5/100

def celsius_to_fahrenheit(celsius):
    return (celsius * 9 / 5) + 32

print(celsius_to_fahrenheit(-3))