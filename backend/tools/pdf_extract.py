import pdfplumber

def extract_pdf_sections(pdf_path):
    sections = []

    with pdfplumber.open(pdf_path) as pdf:
        for i, page in enumerate(pdf.pages):
            text = page.extract_text()
            if text:
                sections.append({
                    "page": i + 1,
                    "text": text
                })

    return sections
