import requests
from pathlib import Path
import hashlib

CACHE_DIR = Path("cache/documents")
CACHE_DIR.mkdir(parents=True, exist_ok=True)

def fetch_pdf(url: str) -> Path:
    filename = hashlib.md5(url.encode()).hexdigest() + ".pdf"
    path = CACHE_DIR / filename

    if path.exists():
        return path

    response = requests.get(url, timeout=15)
    response.raise_for_status()

    path.write_bytes(response.content)
    return path
