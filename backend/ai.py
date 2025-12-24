import os
from typing import Generator
from openai import OpenAI

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
if not OPENROUTER_API_KEY:
    raise RuntimeError("OPENROUTER_API_KEY not set")

client = OpenAI(
    api_key=OPENROUTER_API_KEY,
    base_url="https://openrouter.ai/api/v1",
)

def stream_ai_answer(question: str, context: str) -> Generator[str, None, None]:
    response = client.chat.completions.create(
        model="openai/gpt-4o-mini",
        stream=True,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a research assistant. "
                    "Answer using only the provided sources. "
                    "Cite facts as [1], [2], etc."
                )
            },
            {
                "role": "user",
                "content": f"SOURCES:\n{context}\n\nQUESTION:\n{question}"
            }
        ],
        extra_headers={
            "HTTP-Referer": os.getenv("OPENROUTER_SITE_URL", ""),
            "X-Title": os.getenv("OPENROUTER_SITE_NAME", ""),
        }
    )

    for chunk in response:
        delta = chunk.choices[0].delta
        if delta and delta.content:
            yield delta.content
 