from uuid import UUID
from datetime import date
from pydantic import BaseModel, EmailStr, Field

class BookingCreate(BaseModel):
  package_id:int
  travel_date:date
  number_of_adults:int
  number_of_children:int   
  payment_status:str 
  status:str

class ContactUsCreate(BaseModel):
  name:str
  email:EmailStr
  phone:str
  subject:str
  message:str

class PackageReviewCreate(BaseModel):
  package_id:int
  user_id:UUID 
  rating: int = Field(ge=1, le=5)
  review:str =""

class PackageReviewUpdate(BaseModel): 
  rating:int =0
  review:str =""