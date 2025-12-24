from dotenv import load_dotenv
load_dotenv()

import requests
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi import Query

from streamer import sse_stream

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/stream")
def stream(question: str):
    return StreamingResponse(
        sse_stream(question),
        media_type="text/event-stream"
    )

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/pdf-proxy")
def pdf_proxy(url: str = Query(...)):
    """
    Proxy external PDFs to avoid CORS issues
    """
    r = requests.get(url, stream=True, timeout=15)

    return StreamingResponse(
        r.iter_content(chunk_size=8192),
        media_type="application/pdf",
        headers={
            "Access-Control-Allow-Origin": "*",
            "Content-Disposition": "inline",
        },
    )