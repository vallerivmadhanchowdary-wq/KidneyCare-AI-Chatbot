import pymupdf
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]

pdf_folder = root / "data" / "raw_pdfs"
output_folder = root / "data" / "extracted_text"

output_folder.mkdir(parents=True, exist_ok=True)

dataset = []

for pdf_file in sorted(pdf_folder.rglob("*.pdf")):
    with pymupdf.open(pdf_file) as document:
        for page_number, page in enumerate(document, start=1):
            text = page.get_text().strip()

            if text:
                dataset.append({
                    "source": pdf_file.name,
                    "page": page_number,
                    "language": "English",
                    "text": text
                })
            else:
                print(f"Empty page: {pdf_file.name}, {page_number}")

    print(f"Extracted: {pdf_file.name}")

with open(output_folder / "ckd_dataset.json", "w", encoding="utf-8") as file:
    json.dump(dataset, file, ensure_ascii=False, indent=4)

print(f"Total extracted pages: {len(dataset)}")
print("Dataset saved successfully")