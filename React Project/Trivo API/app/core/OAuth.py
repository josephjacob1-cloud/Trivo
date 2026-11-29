from fastapi.security import OAuth2PasswordBearer

from app.core.config import ACCESS_TOKEN_EXPIRE_MINUTES, SECRET_KEY, ALGORITHM
from jose import jwt, JWTError
from datetime import datetime, timedelta
from fastapi import Depends, HTTPException, status


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

async def create_token(data):
    exp = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    data.update({"exp":exp})
    token = jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)
    return token

async def verify_token(token:str=Depends(oauth2_scheme)):
    credential_exception = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authorization failed or timeout", headers={"WWW-Authenticate": "Bearer"})
    try:
        payload = jwt.decode(token, key=SECRET_KEY, algorithms=[ALGORITHM])
        username =  payload.get("username")
        if username is None:
            raise credential_exception
    except JWTError as e:
        raise credential_exception
    print(payload)
    return payload


def allow_roles(*roles):
    async def role_checker(
        current_user: dict = Depends(verify_token)
    ):
        if current_user.get("role") not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You don't have permission to access this resource"
            )

        return current_user

    return role_checker