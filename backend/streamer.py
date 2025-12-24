import time
from typing import Generator, List, Dict

from tools.web_search import web_search
from tools.document_fetch import fetch_pdf
from tools.pdf_extract import extract_pdf_sections
from schemas.events import sse_event
from ai import stream_ai_answer


def sse_stream(question: str) -> Generator[str, None, None]:
    yield sse_event("tool", "searching_web")
    time.sleep(0.3)

    urls = web_search(question)

    if not urls:
        yield sse_event("text", "No sources found.")
        yield sse_event("done", "")
        return

    wants_pdf = "pdf" in question.lower()

    pdf_urls = [u for u in urls if u.lower().endswith(".pdf")]
    web_urls = [u for u in urls if not u.lower().endswith(".pdf")]

    if wants_pdf and not pdf_urls:
        yield sse_event("tool", "refining_search_for_pdfs")
        time.sleep(0.3)
        refined = web_search(f"{question} filetype:pdf")
        pdf_urls = [u for u in refined if u.lower().endswith(".pdf")]

    # -----------------------------
    # CASE 1: PDF SOURCES

    if pdf_urls:
        yield sse_event("tool", "reading_pdf_sources")
        time.sleep(0.3)

        sources: List[Dict] = []

        for pdf_url in pdf_urls[:3]:
            try:
                pdf_file = fetch_pdf(pdf_url)
                sections = extract_pdf_sections(pdf_file)

                for sec in sections:
                    sources.append({
                        "url": pdf_url,        #FULL URL
                        "page": sec["page"],
                        "text": sec["text"],
                    })

            except Exception:
                continue

        if not sources:
            yield sse_event("text", "Unable to extract PDF content.")
            yield sse_event("done", "")
            return

        context = "\n\n".join(
            f"[{i+1}] {s['text']}"
            for i, s in enumerate(sources[:5])
        )

        yield sse_event("tool", "analyzing_sources")
        time.sleep(0.3)

        for token in stream_ai_answer(question, context):
            yield sse_event("text", token)

        # CITATIONS
        citations = [
            {
                "id": i + 1,
                "type": "pdf",
                "source": s["url"],     #FULL URL
                "page": s["page"],
            }
            for i, s in enumerate(sources[:5])
        ]

        yield sse_event("citations", citations)
        yield sse_event("done", "")
        return

    # -----------------------------
    # CASE 2: WEB FALLBACK

    yield sse_event("tool", "using_web_sources")
    time.sleep(0.3)

    context = "\n\n".join(
        f"[{i+1}] {url}"
        for i, url in enumerate(web_urls[:5])
    )

    for token in stream_ai_answer(question, context):
        yield sse_event("text", token)

    citations = [
        {
            "id": i + 1,
            "type": "web",
            "source": url,
        }
        for i, url in enumerate(web_urls[:5])
    ]

    yield sse_event("citations", citations)
    yield sse_event("done", "")
