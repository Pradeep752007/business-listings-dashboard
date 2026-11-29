import json
import requests

API_URL = "http://127.0.0.1:8000/listings/bulk"

with open("listings.json", "r", encoding="utf-8") as file:
    listings = json.load(file)

batch_size = 100
total_inserted = 0

for i in range(0, len(listings), batch_size):
    batch = listings[i:i + batch_size]

    response = requests.post(
        API_URL,
        json={"listings": batch},
        timeout=60
    )

    response.raise_for_status()

    result = response.json()
    total_inserted += result["inserted_count"]

    print(f"Batch completed: {total_inserted}/{len(listings)}")

print(f"Successfully inserted {total_inserted} records.")