from uuid import UUID

from fastapi import APIRouter, HTTPException, status, Depends
from app.core.OAuth import verify_token
from app.db.database import get_db
from app.crud.agent import get_all_booking, get_all_users, get_all_consultant, get_all_customers, get_deactivated_users, activate_user, deactivate_user
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import  USER_AGENT

router = APIRouter()

@router.get("/getAllBooking")
async def getAllBooking(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see the bookings") 
    return await get_all_booking(db)

@router.get("/getAllUsers")
async def getAllUsers(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the Users") 
    return await get_all_users(db)

@router.get("/getAllConsultant")
async def getAllConsultants(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the Consultants") 
    return await get_all_consultant(db)

@router.get("/getAllCustomers")
async def getAllCustomers(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the customers") 
    return await get_all_customers(db)

@router.get("/getDeactivatedUsers")
async def getDeactivatedUsers(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the customers") 
    return await get_deactivated_users(db)

@router.patch("/deactivateUser/{id}")
async def deactivateUser(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the customers") 
    return await deactivate_user(id, db)

@router.patch("/activateUser/{id}")
async def activateUser(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can see all the customers") 
    return await activate_user(id, db)

