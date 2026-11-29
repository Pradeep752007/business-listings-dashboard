from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import Listing
from schemas import ListingBulkCreate

router = APIRouter()


# 1. Bulk insert listings
@router.post("/listings/bulk")
def bulk_insert_listings(
    payload: ListingBulkCreate,
    db: Session = Depends(get_db)
):
    listings = [
        Listing(**item.model_dump())
        for item in payload.listings
    ]

    db.add_all(listings)
    db.commit()

    return {
        "message": "Listings inserted successfully",
        "inserted_count": len(listings)
    }


# 2. City-wise count
@router.get("/dashboard/cities")
def city_wise_count(db: Session = Depends(get_db)):
    results = (
        db.query(
            Listing.city,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.city)
        .order_by(func.count(Listing.id).desc())
        .all()
    )

    return [
        {"city": city or "Unknown", "count": count}
        for city, count in results
    ]


# 3. Category-wise count
@router.get("/dashboard/categories")
def category_wise_count(db: Session = Depends(get_db)):
    results = (
        db.query(
            Listing.category,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.category)
        .order_by(func.count(Listing.id).desc())
        .all()
    )

    return [
        {"category": category or "Unknown", "count": count}
        for category, count in results
    ]


# 4. Source-wise count
@router.get("/dashboard/sources")
def source_wise_count(db: Session = Depends(get_db)):
    results = (
        db.query(
            Listing.source,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.source)
        .order_by(func.count(Listing.id).desc())
        .all()
    )

    return [
        {"source": source or "Unknown", "count": count}
        for source, count in results
    ]


# 5. Total listings
@router.get("/dashboard/summary")
def dashboard_summary(db: Session = Depends(get_db)):
    total = db.query(func.count(Listing.id)).scalar() or 0
    cities = db.query(Listing.city).distinct().count()
    categories = db.query(Listing.category).distinct().count()
    sources = db.query(Listing.source).distinct().count()

    return {
        "total_listings": total,
        "total_cities": cities,
        "total_categories": categories,
        "total_sources": sources
    }


# 6. Fetch listings for a table
@router.get("/listings")
def get_listings(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    limit = min(limit, 500)

    results = (
        db.query(Listing)
        .order_by(Listing.id.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return results