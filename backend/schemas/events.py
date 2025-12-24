import json

def sse_event(event_type: str, payload) -> str:
    """
    Formats SSE event with JSON-safe payload
    """
    if isinstance(payload, (dict, list)):
        payload = json.dumps(payload)

    return f"data: {event_type}|{payload}\n\n"
