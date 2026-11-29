from pydantic import BaseModel, Field
from typing import Optional


class ListingCreate(BaseModel):
    business_name: str = Field(min_length=1, max_length=255)
    category: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    source: Optional[str] = None


class ListingBulkCreate(BaseModel):
    listings: list[ListingCreate]


class ListingResponse(ListingCreate):
    id: int

    class Config:
        from_attributes = True