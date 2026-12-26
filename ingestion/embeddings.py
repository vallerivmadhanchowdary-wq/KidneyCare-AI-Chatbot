import json
import csv
import chromadb
from pathlib import Path
from sentence_transformers import SentenceTransformer

root = Path(__file__).resolve().parents[1]

with open(root / "data/processed/chunks.json",
          "r", encoding="utf-8") as file:
    chunks = json.load(file)

with open(root / "data/processed/source_registry.csv",
          "r", encoding="utf-8-sig") as file:

    sources = {
        row["source"]: row
        for row in csv.DictReader(file)
        if row["review_status"].strip().lower() == "approved"
        and all(row[field].strip() for field in [
            "publisher", "country", "publication_date",
            "source_url", "license"
        ])
    }

chunks = [
    chunk for chunk in chunks
    if chunk["source"] in sources
]

if not chunks:
    raise SystemExit("No approved medical sources found.")

print("Loading embedding model...")

model = SentenceTransformer(
    "intfloat/multilingual-e5-small",
    device="cpu"
)

client = chromadb.PersistentClient(
    path=str(root / "vector_db")
)

collection = client.get_or_create_collection(
    name="ckd_knowledge",
    embedding_function=None,
    configuration={"hnsw": {"space": "cosine"}}
)

batch_size = 32

for start in range(0, len(chunks), batch_size):

    batch = chunks[start:start + batch_size]

    documents = [chunk["text"] for chunk in batch]

    embeddings = model.encode(
        ["passage: " + text for text in documents],
        normalize_embeddings=True
    ).tolist()

    metadatas = []

    for chunk in batch:
        source = sources[chunk["source"]]

        metadatas.append({
            "source": chunk["source"],
            "page": chunk["page"],
            "language": chunk["language"],
            "publisher": source["publisher"],
            "country": source["country"],
            "publication_date": source["publication_date"],
            "source_url": source["source_url"]
        })

    collection.upsert(
        ids=[chunk["chunk_id"] for chunk in batch],
        documents=documents,
        embeddings=embeddings,
        metadatas=metadatas
    )

    print(f"Processed {min(start + batch_size, len(chunks))}/{len(chunks)}")

print("Vector database created successfully")
print("Total stored chunks:", collection.count())