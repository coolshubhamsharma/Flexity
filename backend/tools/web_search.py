import os
import requests
from typing import List

SERPER_API_KEY = os.getenv("SERPER_API_KEY")

if not SERPER_API_KEY:
    raise RuntimeError("SERPER_API_KEY not set")

def web_search(query: str, limit: int = 5) -> List[str]:
    response = requests.post(
        "https://google.serper.dev/search",
        headers={
            "X-API-KEY": SERPER_API_KEY,
            "Content-Type": "application/json",
        },
        json={
            "q": query,
            "num": limit,
        },
        timeout=10,
    )

    response.raise_for_status()
    data = response.json()

    urls = []
    for result in data.get("organic", []):
        if "link" in result:
            urls.append(result["link"])

    return urls
