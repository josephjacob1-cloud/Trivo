from fastapi import APIRouter, HTTPException, status, Depends
from uuid import UUID
from app.core.OAuth import verify_token
from app.core.config import USER_CUSTOMER, USER_AGENT
from app.db.database import get_db
from app.crud.customer import book_package,cancel_package, block_package, view_customer_package, get_my_booking, add_contact_us, add_review, get_all_review, get_review_package_id, update_review, delete_review, view_package_detail, view_package_detail_id, get_my_booking_by_id, unblock_package, get_review_package_and_user_id, activate_review, deactivate_review,  get_latest_packages_reviews, get_enquiries, update_enquiry, get_enquiriesByID
from sqlalchemy.ext.asyncio import AsyncSession
from app.schema.customer import BookingCreate, ContactUsCreate, ContactUsUpdateAction, PackageReviewCreate, PackageReviewUpdate
from app.core.OAuth import allow_roles
from app.crud.customer import view_package_detail
from app.db.database import get_db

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

# @router.get("/viewCustomerPackagesDetail")
# async def viewCustomerPackagesDetail(db:AsyncSession=Depends(get_db), payload:dict = Depends(verify_token)):
#     print(payload.get("role"), USER_CUSTOMER, USER_AGENT)
#     if payload.get("role") not in (USER_CUSTOMER, USER_AGENT):
#        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer can se the packages") 
#     return await view_package_detail(db)

@router.get("/viewCustomerPackagesDetail")
async def viewCustomerPackagesDetail(
    keyword: str = None,
    destination_id: int = None,
    category: str = None,
    min_price: float = None,
    max_price: float = None,
    min_days: int = None,
    max_days: int = None,
    min_rating: float = None,
    db: AsyncSession = Depends(get_db), 
    payload:dict = Depends(verify_token)
):
    if payload.get("role") not in (USER_CUSTOMER, USER_AGENT):
       raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer/agents can see the packages") 
    return await view_package_detail(
        db,
        active_only=True,
        keyword=keyword,
        destination_id=destination_id,
        category=category,
        min_price=min_price,
        max_price=max_price,
        min_days=min_days,
        max_days=max_days,
        min_rating=min_rating
    )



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

@router.patch("/cancelBooking/{id}")
async def cancelBooking(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_CUSTOMER:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only customer can cancel packages") 
    return await cancel_package(id, db, payload)

@router.patch("/blockBooking/{id}")
async def blockBooking(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can block packages") 
    return await block_package(id, db, payload)

@router.patch("/unblockBooking/{id}")
async def unblockBooking(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    if payload.get("role") != USER_AGENT:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only agent can unblock packages") 
    return await unblock_package(id, db, payload)

@router.get("/getMyBooking")
async def get_Booking(db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    return await get_my_booking(db, payload)

@router.get("/getMyBookingById/{id}")
async def get_BookingById(id:UUID, db:AsyncSession=Depends(get_db), payload:dict=Depends(verify_token)):
    return await get_my_booking_by_id(id, db, payload)

@router.post("/contactUs")
async def contactUs(contact:ContactUsCreate, db:AsyncSession=Depends(get_db)):
    return await add_contact_us(contact, db)

@router.get("/getenquiries")
async def getEnquiries(db:AsyncSession=Depends(get_db)):
     return await get_enquiries(db)

@router.get("/getEnquiriesByID/{id}")
async def getEnquiriesByID(id:UUID, db:AsyncSession=Depends(get_db)):
     return await get_enquiriesByID(id, db)

@router.patch("/updateEnquiry/{id}")
async def updateEnquiry(id:UUID, update:ContactUsUpdateAction, db:AsyncSession=Depends(get_db)):
     return await update_enquiry(id,update, db)

@router.post("/addReview")
async def addReview(review:PackageReviewCreate, db:AsyncSession=Depends(get_db)):
    return await add_review(review, db)

@router.get("/allReviews")
async def getAllReviews(db:AsyncSession=Depends(get_db)):
    return await get_all_review(db)

@router.get("/getReviewByPackageID/{id}")
async def getReviewByPackageID(id:int, db:AsyncSession=Depends(get_db)):
    return await get_review_package_id(id, db)

@router.get("/getReviewByPackageAndUserID/{packageid}/{userid}")
async def getReviewByPackageAndUserID(packageid:int, userid:UUID, db:AsyncSession=Depends(get_db)):
    return await get_review_package_and_user_id(packageid, userid, db)

@router.put("/updateReview/{id}")
async def updateReview(id:UUID,review:PackageReviewUpdate, db:AsyncSession=Depends(get_db)):
    return await update_review(id, review, db)

@router.delete("/deleteReview/{id}")
async def deleteReview(id:UUID, db:AsyncSession=Depends(get_db)):
    return await delete_review(id, db)

@router.patch("/activateReview/{id}")
async def activateReview(id:UUID, db:AsyncSession=Depends(get_db)):
     return await activate_review(id, db)

@router.patch("/deactivateReview/{id}")
async def deactivateReview(id:UUID, db:AsyncSession=Depends(get_db)):
     return await deactivate_review(id, db)

@router.get("/getLatestPackagesAndReviews")
async def getLatestPackagesAndReviews(db:AsyncSession=Depends(get_db)):
     return await get_latest_packages_reviews(db)
