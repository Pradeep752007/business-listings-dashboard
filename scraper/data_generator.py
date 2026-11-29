import json
import random
from faker import Faker

fake = Faker("en_IN")

cities = [
    "Chennai", "Bengaluru", "Hyderabad", "Mumbai",
    "Kochi", "Coimbatore", "Delhi", "Pune",
    "Kolkata", "Jaipur"
]

categories = [
    "Restaurant", "Healthcare", "Education", "IT Services",
    "Real Estate", "Retail", "Automobile", "Fitness",
    "Travel", "Finance"
]

business_prefixes = [
    "Prime", "Elite", "Urban", "Global", "Bright",
    "Royal", "Smart", "Green", "Classic", "Modern"
]

business_suffixes = [
    "Solutions", "Enterprises", "Services", "Hub",
    "Center", "Associates", "Group", "Studio",
    "Agency", "Point"
]

listings = []

for i in range(600):
    city = random.choice(cities)
    category = random.choice(categories)

    business_name = (
        f"{random.choice(business_prefixes)} "
        f"{category} {random.choice(business_suffixes)} {i+1}"
    )

    listing = {
        "business_name": business_name,
        "category": category,
        "city": city,
        "address": fake.street_address(),
        "phone": fake.phone_number()[:20],
        "source": "Sample Dataset"
    }

    listings.append(listing)

with open("listings.json", "w", encoding="utf-8") as file:
    json.dump(listings, file, indent=4, ensure_ascii=False)

print(f"Generated {len(listings)} sample listings.")