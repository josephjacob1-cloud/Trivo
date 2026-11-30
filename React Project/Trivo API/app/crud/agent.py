from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import func, select
from starlette import status
from app.model.packages import Package
from app.model.customer import Booking
from app.model.user import User
from app.model.user import User


async def get_all_booking(db:AsyncSession):
    data = await db.execute(select(Booking, Package, User).join(Package, Booking.package_id == Package.id).join(User, Booking.customer_id == User.id))
    packs = data.all()
    bookings = []
    for b,p,u in packs:
        item = {
            "id": b.id,            
            "package_id": p.id,
            "package_name": p.name,
            "booking_number": b.booking_number,
            "travel_date": b.travel_date,
            "number_of_adults":b.number_of_adults ,
            "number_of_children":b.number_of_children ,
            "total_amount":b.total_amount,
            "payment_status": b.payment_status,
            "status": b.status,           
            "currency":b.currency ,
            "discount":b.discount ,
            "coverImage":p.coverImage,
            "days":p.days,
            "userName":u.name,
            "userID":u.id,
            "userEmail":u.email,
            "userPhone":u.phone
        }
        bookings.append(item)
    return bookings

async def get_all_users(db:AsyncSession):
    data = await db.execute(select(User))
    users = data.scalars().all()
    return users

async def get_all_consultant(db:AsyncSession):
    data = await db.execute(select(User).where(User.role=="consultant"))
    consultants = data.scalars().all()
    return consultants

async def get_all_customers(db:AsyncSession):
    data = await db.execute(select(User).where(User.role=="customer"))
    custmers = data.scalars().all()
    return custmers

async def get_deactivated_users(db:AsyncSession):
    data = await db.execute(select(User).where(User.active != True))
    users = data.scalars().all()
    return users


async def activate_user(id:UUID, db:AsyncSession):
    data = await db.execute(select(User).where(User.id == id))
    user = data.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    user.active = True
    await db.commit()
    await db.refresh(user)
    return user
    

async def deactivate_user(id:UUID, db:AsyncSession):
    data = await db.execute(select(User).where(User.id == id))
    user = data.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    user.active = False
    await db.commit()
    await db.refresh(user)
    return user

