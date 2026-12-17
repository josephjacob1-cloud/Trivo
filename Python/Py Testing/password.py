def validate_password(password):
    if len(password)>=8:
        return "Valid Password"
    raise ValueError("Invalid Password")