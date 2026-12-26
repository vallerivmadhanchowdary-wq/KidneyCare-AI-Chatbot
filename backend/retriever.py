import chromadb
from pathlib import Path
from sentence_transformers import SentenceTransformer

root = Path(__file__).resolve().parents[1]

model = SentenceTransformer(
    "intfloat/multilingual-e5-small",
    device="cpu"
)

client = chromadb.PersistentClient(
    path=str(root / "vector_db")
)

collection = client.get_collection(
    name="ckd_knowledge",
    embedding_function=None
)

def retrieve(question, top_k=3):

    embedding = model.encode(
        ["query: " + question],
        normalize_embeddings=True
    ).tolist()

    results = collection.query(
        query_embeddings=embedding,
        n_results=min(top_k, collection.count())
    )

    documents = []

    for text, metadata in zip(
        results["documents"][0],
        results["metadatas"][0]
    ):
        documents.append({
            "text": text,
            **metadata
        })

    return documents

if __name__ == "__main__":

    question = input("Enter your question: ")

    for result in retrieve(question):
        print("\nSource:", result["source"])
        print("Page:", result["page"])
        print("Text:", result["text"])