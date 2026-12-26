import json
import re
import csv
from pathlib import Path

root = Path(__file__).resolve().parents[1]

input_file = root / "data/extracted_text/ckd_dataset.json"
output_folder = root / "data/processed"

output_folder.mkdir(parents=True, exist_ok=True)

with open(input_file, "r", encoding="utf-8") as file:
    dataset = json.load(file)

cleaned_data = []
chunks = []

chunk_size = 250
overlap = 50

for record in dataset:
    text = record["text"]
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()

    if not text:
        continue

    cleaned_data.append({
        **record,
        "text": text
    })

    words = list(re.finditer(r"\S+", text))

    for start in range(0, len(words), chunk_size - overlap):
        end = min(start + chunk_size, len(words))

        chunk_text = text[
            words[start].start():words[end - 1].end()
        ]

        chunks.append({
            "chunk_id": f"chunk_{len(chunks) + 1:06d}",
            "source": record["source"],
            "page": record["page"],
            "language": record["language"],
            "text": chunk_text
        })

        if end == len(words):
            break

with open(output_folder / "cleaned_dataset.json", "w", encoding="utf-8") as file:
    json.dump(cleaned_data, file, ensure_ascii=False, indent=4)

with open(output_folder / "chunks.json", "w", encoding="utf-8") as file:
    json.dump(chunks, file, ensure_ascii=False, indent=4)

registry = output_folder / "source_registry.csv"

if not registry.exists():
    with open(registry, "w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)

        writer.writerow([
            "source",
            "publisher",
            "country",
            "publication_date",
            "source_url",
            "license",
            "review_status"
        ])

        for source in sorted({record["source"] for record in dataset}):
            writer.writerow([
                source, "", "", "", "", "", "pending"
            ])

print("Data cleaning completed")
print(f"Total cleaned pages: {len(cleaned_data)}")
print(f"Total chunks created: {len(chunks)}")
print("Source registry ready")
print("Dataset preparation completed successfully")