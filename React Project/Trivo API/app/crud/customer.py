import math
from uuid import UUID

from sqlalchemy import or_, cast, Text, exists, any_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import desc, func, select
from sqlalchemy.dialects.postgresql import ARRAY
from app.crud.destination import get_destinations_by_ID, view_destination_images
from app.model.packages import Package
from app.model.user import User
from app.schema.customer import BookingCreate, ContactUsCreate, ContactUsUpdateAction, PackageReviewCreate, PackageReviewUpdate
from app.model.customer import Booking, ContactUs, Review
from fastapi import  HTTPException, status
from app.model.destination import Destination


async def view_customer_package(db:AsyncSession):
    data= await db.execute(select(Package).where(Package.active == True))
    packs = data.scalars().all()
    return packs
async def view_package_detail_id(id:int, db:AsyncSession):
    data = await db.execute(select(Package).where(Package.id == id))
    pack=data.scalar_one_or_none()
    if not pack:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Package not found"
        )
        # for p in packs:
    review = await get_review_package_id(pack.id, db)
    review = [r for r in review if r.active]
    review_data = []
    rating_sum = 0
    for r in review:
        customer_result = await db.execute(select(User).where(User.id==r.user_id))
        customer = customer_result.scalar_one_or_none()
        rating_sum += r.rating
        r={
            "user": customer.name if customer else "Unknown",
            "rating": r.rating,
            "review": r.review,
            "created_at": r.created_at
        }
        review_data.append(r)
    b_count = await get_booking_count_pack(pack.id, db)
    destinations = []
    for i in (pack.destination_ids or []):
        d = await get_destinations_by_ID(i, db)
        imgs = await view_destination_images(d.id, db)            
        destination_data = {
            "id": d.id,
            "name": d.name,  
            "slug": d.nickname,
            "country": d.country,
            "city": d.city,
            "description": d.description,
            "images": imgs
        }   
        destinations.append(destination_data)

    items = {
        "id":pack.id,
        "name":pack.name,
        "packageName":pack.name,
        "days" : pack.days,
        "category":pack.category,            
        "slug":pack.name,            
        "description":pack.description,
        "price":{
            "discount":20,
            "currency":"INR",
            "original":math.floor(pack.price + (pack.price *20 / 100)),
            "offer" : pack.price
        },
        "destination_ids":pack.destination_ids,
        "bookingCount":b_count,
        "review":review_data,
        "rating": rating_sum / len(review) if review else 0,
        "totalReviews": len(review),
        "destination":destinations,
        "coverImage":pack.coverImage,
        "highlights":pack.highlights,
        "itinerary":pack.itinerary,
        "inclusions":pack.inclusions,
        "exclusions":pack.exclusions,
        "hotel":pack.hotel,
        "transport":pack.transport,
        "cancellationPolicy": pack.cancellationPolicy,
        "languages":pack.languages,
        "maxGuests":pack.maxGuests,
        "minimumAge":pack.minimumAge,
        "meetingPoint":pack.meetingPoint,
        "tourType":pack.tourType,
        "status":pack.active,
        "reportingTime":pack.reportingTime,
        "created_date":pack.created_date,
        "modified_at":pack.modified_at
    }
    # packages.append(items)  
    return items    

async def view_package_detail(
    db: AsyncSession,
    active_only: bool = True,
    keyword: str = None,
    destination_id: int = None,
    category: str = None,
    min_price: float = None,
    max_price: float = None,
    min_days: int = None,
    max_days: int = None,
    min_rating: float = None
):
    query = select(Package)

    # Customer visibility
    if active_only:
        query = query.where(Package.active.is_(True))

    # 1. Keyword search
    if keyword and keyword.strip():
        search = f"%{keyword.strip()}%"

        destination_match = exists(
            select(1).select_from(Destination).where(
                Destination.id == any_(Package.destination_ids),
                Destination.name.ilike(search)
            )
        )

        query = query.where(
            or_(
                Package.name.ilike(search),
                Package.description.ilike(search),
                cast(Package.highlights, Text).ilike(search),
                destination_match
            )
        )

    # 2. Destination filter
    if destination_id is not None:
        query = query.where(
            Package.destination_ids.any(destination_id)
        )

    # 3. Category filter
    if category:
        query = query.where(
            func.lower(Package.category) == category.strip().lower()
        )

    # 4. Price filter
    if min_price is not None:
        query = query.where(Package.price >= min_price)

    if max_price is not None:
        query = query.where(Package.price <= max_price)

    # 5. Duration filter
    if min_days is not None:
        query = query.where(Package.days >= min_days)

    if max_days is not None:
        query = query.where(Package.days <= max_days)

    # 6. Minimum rating filter
    if min_rating is not None:
        average_rating = (
            select(func.avg(Review.rating))
            .where(
                Review.package_id == Package.id,
                Review.active.is_(True)
            )
            .correlate(Package)
            .scalar_subquery()
        )

        query = query.where(average_rating >= min_rating)

    data= await db.execute(query)
    packs = data.scalars().all()
    packages = []
    
    for p in packs:
        review = await get_review_package_id(p.id, db)
        review_data = []
        rating_sum = 0
        for r in review:
            r.customer = await db.execute(select(User).where(User.id==r.user_id))
            review = [r for r in review if r.active]
            r.customer = r.customer.scalar_one_or_none()
            rating_sum += r.rating
            r={
                "user": r.customer.name,
                "rating": r.rating,
                "review": r.review,
                "created_at": r.created_at
            }
            review_data.append(r)
        b_count = await get_booking_count_pack(p.id, db)
        destinations = []
        for i in (p.destination_ids or []):
            d = await get_destinations_by_ID(i, db)
            imgs = await view_destination_images(d.id, db)            
            destination_data = {
                "id": d.id,
                "name": d.name,  
                "slug": d.nickname,
                "country": d.country,
                "city": d.city,
                "description": d.description,
                "images": imgs
            }   
            destinations.append(destination_data)

        items = {
            "id":p.id,
            "name":p.name,
            "packageName":p.name,
            "days" : p.days,
            "category":p.category,            
            "slug":p.name,            
            "description":p.description,
            "price":{
                "discount":10,
                "currency":"INR",
                "original":math.floor(p.price + (p.price%10)),
                "offer" : p.price
            },
            "destination_ids":p.destination_ids,
            "bookingCount":b_count,
            "review":review_data,
            "rating": rating_sum / len(review) if review else 0,
            "totalReviews": len(review),
            "destination":destinations,
            "coverImage":p.coverImage,
            "highlights":p.highlights,
            "itinerary":p.itinerary,
            "inclusions":p.inclusions,
            "exclusions":p.exclusions,
            "hotel":p.hotel,
            "transport":p.transport,
            "cancellationPolicy": p.cancellationPolicy,
            "languages":p.languages,
            "maxGuests":p.maxGuests,
            "minimumAge":p.minimumAge,
            "meetingPoint":p.meetingPoint,
            "tourType":p.tourType,
            "status":p.active,
            "reportingTime":p.reportingTime,
            "created_date":p.created_date,
            "modified_at":p.modified_at
        }
        packages.append(items)
    #     d_ids= p.destination_ids
        
    #     for i in d_ids:

    #     print(d_ids)
    return packages


async def book_package(data:BookingCreate, db:AsyncSession, payload:dict):   
   pack_data = await db.execute(select(Package).where(Package.id==data.package_id))
   pack = pack_data.scalar_one_or_none()
   if not pack:
       raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Package not valid")
   booking = data.model_dump()
   booking["customer_id"] = payload.get("id")
   booking["total_amount"] = pack.price * (data.number_of_adults + data.number_of_children)
   count = await db.execute(select(func.count(Booking.id)))
   total_booking = count.scalar() or 0
   next_booking = f"BK-{str(total_booking + 1).zfill(4)}"
   booking["booking_number"] = next_booking
   new_booking= Booking(**booking)
   db.add(new_booking)
   await db.commit()
   await db.refresh(new_booking)
   return new_booking

async def cancel_package(id:UUID, db:AsyncSession, payload:dict):
    booking_data = await db.execute(select(Booking).where(Booking.id==id))
    booking = booking_data.scalar_one_or_none()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    if str(booking.customer_id) != str(payload.get("id")):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You are not authorized to cancel this booking")
    if booking.status == "cancelled":
        raise HTTPException(status_code=400,detail="Booking is already cancelled")
    
    booking.status = "cancelled"
    await db.commit()
    await db.refresh(booking)
    return  "Booking cancelled successfully"

async def block_package(id:UUID, db:AsyncSession, payload:dict):
    booking_data = await db.execute(select(Booking).where(Booking.id==id))
    booking = booking_data.scalar_one_or_none()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    # if str(booking.customer_id) != str(payload.get("id")):
    #     raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You are not authorized to block this booking")
    if booking.status == "cancelled":
        raise HTTPException(status_code=400,detail="Booking is already cancelled")
    if booking.status == "blocked":
        raise HTTPException(status_code=400,detail="Booking is already blocked")

    booking.status = "blocked"
    await db.commit()
    await db.refresh(booking)
    return  "Booking blocked successfully"

async def unblock_package(id:UUID, db:AsyncSession, payload:dict):
    booking_data = await db.execute(select(Booking).where(Booking.id==id))
    booking = booking_data.scalar_one_or_none()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")

    booking.status = "confirmed"
    await db.commit()
    await db.refresh(booking)
    return  "Booking unblocked successfully"

async def get_my_booking(db:AsyncSession, payload:dict):
    data = await db.execute(select(Booking, Package).join(Package, Booking.package_id==Package.id).where(Booking.customer_id==payload.get("id")))
    myBookings = data.all()
    bookings = []
    for b,p in myBookings:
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
            "days":p.days
        }
        bookings.append(item)
    return bookings
    # packs = data.scalars().all()
    # return packs

async def get_my_booking_by_id(id:UUID, db:AsyncSession, payload:dict):
    data = await db.execute(select(Booking, Package, User).join(Package, Booking.package_id==Package.id).join(User, Booking.customer_id==User.id).where(Booking.id==id))
    myBookings = data.one_or_none()
    if not myBookings:
        raise HTTPException(status_code=404, detail="Booking not found")
    if payload.get("role") !="agent":
        if payload.get("role") =="agent" or str(myBookings[0].customer_id) != str(payload.get("id")):
            raise HTTPException(status_code=403, detail="You are not authorized to view this booking")
    b,p,u = myBookings
    return {
        "id": b.id,  
        "userName": u.name,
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
        "meetingPoint":p.meetingPoint,
        "reportingTime":p.reportingTime
    }
    

async def get_booking_count_pack(id:int, db:AsyncSession):
    data = await db.execute(select(func.count(Booking.id)).where(Booking.package_id==id))
    count = data.scalar() or 0
    return count

async def add_contact_us(data: ContactUsCreate, db:AsyncSession):
    new_contact = ContactUs(**data.dict())
    db.add(new_contact)
    await db.commit()
    await db.refresh(new_contact)
    return new_contact

async def get_enquiries(db:AsyncSession):
    enq = await db.execute(select(ContactUs, Package).outerjoin(Package, ContactUs.package_id==Package.id)
                           .order_by(
                               desc(ContactUs.modified_at)
                           ))
    enquiries = enq.all()
    result = []
    for c,p in enquiries:
        item = {
            "id":c.id,
            "subject":c.subject,
            "name":c.name,
            "email":c.email,
            "phone":c.phone,
            "message":c.message,
            "action":c.action,
            "package_id":c.package_id,
            "package_name": p.name if p else None   
        }
        result.append(item)
    return result

async def get_enquiriesByID(id:UUID, db:AsyncSession):
    user = await db.execute(select(User).where(User.id == id))
    userData = user.scalar_one_or_none()
    if not userData:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Enquiries not found") 
    
    enq = await db.execute(select(ContactUs, Package).outerjoin(Package, ContactUs.package_id==Package.id)
                           .where(ContactUs.email == userData.email)
                           .order_by(
                               desc(ContactUs.modified_at)
                           ))
    enquiries = enq.all()
    result = []
    for c,p in enquiries:
        item = {
            "id":c.id,
            "subject":c.subject,
    #         # "name":c.name,
    #         # "email":c.email,
    #         # "phone":c.phone,
            "message":c.message,
            "action":c.action,
            "package_id":c.package_id,
            "package_name": p.name if p else None
        }
        result.append(item)
    return result

async def update_enquiry(id:UUID, action:ContactUsUpdateAction, db:AsyncSession):
    data = await db.execute(select(ContactUs).where(ContactUs.id == id))
    enq = data.scalar_one_or_none()
    if not enq:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Enquiry details not found") 
    
    enq.action = action.action
    await db.commit()
    await db.refresh(enq)
    return "Updated successfully"

async def add_review(review:PackageReviewCreate, db:AsyncSession):
    new_review = Review(**review.dict())
    db.add(new_review)
    await db.commit()
    await db.refresh(new_review)
    return new_review

async def get_all_review(db:AsyncSession):     
    data = await db.execute(select(Review, User, Package).join(User, Review.user_id==User.id)
                            .join(Package, Review.package_id==Package.id)
                            .order_by(
                                desc(Review.created_at)
                            ))
    reviews = data.all() 
    result = []
    for r,u,p in reviews:
        item = {
            "id": r.id,
            "user_email": u.email,
            "user_name": u.name,
            "package_id": r.package_id,
            "package_name": p.name,
            "rating": r.rating,
            "review": r.review,
            "active": r.active,
            "created_at": r.created_at
        }
        result.append(item)
    return result

async def get_review_package_id(id:int, db:AsyncSession):
    data = await db.execute(select(Review).where(Review.package_id==id))
    reviews = data.scalars().all()
    return reviews  

async def get_review_package_and_user_id(package_id:int, user_id:UUID, db:AsyncSession):
    data = await db.execute(select(Review).where(Review.package_id==package_id, Review.user_id==user_id))
    reviews = data.scalars().all()
    return reviews  

async def update_review(id:UUID, update:PackageReviewUpdate, db:AsyncSession):
    data = await db.execute(select(Review).where(Review.id==id))
    review = data.scalar_one_or_none()
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Package review not found")
    review.rating = update.rating
    review.review = update.review
    await db.commit()
    await db.refresh(review)
    return review

async def delete_review(id:UUID, db:AsyncSession):    
    data = await db.execute(select(Review).where(Review.id==id))
    review = data.scalar_one_or_none()
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Package review not found") 
    # review.active = False
    await db.delete(review)
    await db.commit()
    # await db.refresh(review)
    return "removed"

async def activate_review(id:UUID, db:AsyncSession):
    data = await db.execute(select(Review).where(Review.id==id))
    review = data.scalar_one_or_none()
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Package review not found") 
    review.active = True
    await db.commit()
    await db.refresh(review)
    return review

async def deactivate_review(id:UUID, db:AsyncSession):
    data = await db.execute(select(Review).where(Review.id==id))
    review = data.scalar_one_or_none()
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Package review not found") 
    review.active = False
    await db.commit()
    await db.refresh(review)
    return review

async def get_latest_packages_reviews(db:AsyncSession):
    data = await db.execute(select(Review, Package, User).join(Package, Review.package_id==Package.id).join(User, Review.user_id==User.id).where(
        Review.active == True
        )
    .order_by(
        desc(Review.rating), 
        desc(Review.created_at)
    ).limit(4)
    )
    rev = data.all()
    reviews = []
    for r,p,u in rev:
        item = {
            "packageName":p.name,
            "package_id":p.id,
            "userName":u.name,
            "review":r.review,
            "id":r.id,
            "rating":r.rating,
            "coverImage":p.coverImage,
            "date":r.created_at
        }
        reviews.append(item)

    packs = await db.execute(select(Package).where(Package.active == True)
                             .order_by(
                                 desc(Package.modified_at)
                             ).limit(4))
    packages = packs.scalars().all()
    result = []
    
    for p in packages:       
        destination = await get_destinations_by_ID(p.destination_ids[0], db)
        item={         
            "id":p.id,
            "name":p.name,
            "coverImage":p.coverImage,
            "modified_at":p.modified_at,
            "category":p.category,
            "city":destination.city,
            "country":destination.country,
            "price":p.price
        }
        result.append(item)

    return {"reviews":reviews, "packages":result}
