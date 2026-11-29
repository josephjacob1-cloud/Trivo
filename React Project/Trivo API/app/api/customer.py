from fastapi import APIRouter, HTTPException, status, Depends
from uuid import UUID
from app.core.OAuth import verify_token
from app.core.config import USER_CUSTOMER, USER_AGENT
from app.db.database import get_db
from app.crud.customer import book_package, view_customer_package, get_my_booking, add_contact_us, add_review, get_all_review, get_review_package_id, update_review, delete_review, view_package_detail, view_package_detail_id
from sqlalchemy.ext.asyncio import AsyncSession
from app.schema.customer import BookingCreate, ContactUsCreate, PackageReviewCreate, PackageReviewUpdate
from app.core.OAuth import allow_roles
from app.crud.customer import view_package_detail

router = APIRouter()

@router.get("/packages")
async def get_customer_packages(
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(allow_roles("customer"))
):
    return await view_package_detail(db)

@router.get("/viewCustomerPackages")
async def viewCustomerPackages(db:AsyncSession=Depends(get_db), payload:dict = Depends(verify_token)):
    if payload["role"] != USER_CUSTOMER:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer can se the packages")
    return await view_customer_package(db)

@router.get("/viewCustomerPackagesDetail")
async def viewCustomerPackagesDetail(db:AsyncSession=Depends(get_db), payload:dict = Depends(verify_token)):
    print(payload.get("role"), USER_CUSTOMER, USER_AGENT)
    if payload.get("role") not in (USER_CUSTOMER, USER_AGENT):
       raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer can se the packages") 
    return await view_package_detail(db)

@router.get("/viewCustomerPackagesDetailById/{id}")
async def viewCustomerPackagesDetailById(id:int, db:AsyncSession=Depends(get_db), current_user: dict = Depends(allow_roles("customer", "agent", "consultant"))):
    package = await view_package_detail_id(id, db)
    if current_user["role"] == "customer" and not package.get("status"):
        raise HTTPException(
            status_code=404,
            detail="Package not found"
        )

    return package


@router.post("/bookPackage")
async def bookPackage(booking:BookingCreate, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_CUSTOMER:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer can book packeges") 
    return await book_package(booking, db, payload)

@router.get("/getMyBooking")
async def get_Booking(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    return await get_my_booking(db, payload)

@router.post("/contactUs")
async def contactUs(contact:ContactUsCreate, db:AsyncSession=Depends(get_db)):
    return await add_contact_us(contact, db)

@router.post("/addReview")
async def addReview(review:PackageReviewCreate, db:AsyncSession=Depends(get_db)):
    return await add_review(review, db)

@router.get("/allReviews")
async def getAllReviews(db:AsyncSession=Depends(get_db)):
    return await get_all_review(db)

@router.get("/getReviewByPackageID/{id}")
async def getReviewByPackageID(id:int, db:AsyncSession=Depends(get_db)):
    return await get_review_package_id(id, db)

@router.put("/updateReview/")
async def updateReview(id:UUID,review:PackageReviewUpdate, db:AsyncSession=Depends(get_db)):
    return await update_review(id, review, db)

@router.patch("/deleteReview/")
async def deleteReview(id:UUID, db:AsyncSession=Depends(get_db)):
    return await delete_review(id, db)