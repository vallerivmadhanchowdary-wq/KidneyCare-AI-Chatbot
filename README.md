# 🩺 KidneyCare AI

## LLM-Powered Medical Chatbot for Chronic Kidney Disease Awareness and Guidance

KidneyCare AI is an AI-powered medical awareness chatbot designed to provide users with accessible information about Chronic Kidney Disease (CKD).

The application uses Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) to generate educational responses based on retrieved medical documents.

It provides a user-friendly conversational interface with multilingual support, medical references, chat history and dark mode.

---

## 1. Project Overview

Chronic Kidney Disease is a significant healthcare concern. Many people lack awareness of its risk factors, symptoms, diagnostic procedures and management.

KidneyCare AI aims to improve awareness by providing an interactive platform where users can ask kidney-related questions in natural language and receive responses supported by medical documents.

The application combines Generative AI, Natural Language Processing, semantic search and vector databases.

### Objectives

- Improve awareness of Chronic Kidney Disease.
- Provide accessible medical information.
- Reduce unsupported AI responses using RAG.
- Support multiple Indian languages.
- Provide medical references along with generated answers.
- Create a simple and interactive healthcare chatbot interface.

---

## 2. Key Features

### AI-Powered Medical Chatbot

- Natural language question answering.
- Gemini API integration.
- Context-based response generation.
- CKD-specific medical knowledge retrieval.

### Retrieval-Augmented Generation (RAG)

- Medical PDF document processing.
- Text extraction and preprocessing.
- Document chunking.
- Vector embedding generation.
- Semantic similarity search.
- Context-aware answer generation.

### Multilingual Support

The application supports interface localization and question answering in the following languages.

- English
- Telugu
- Hindi
- Kannada

### Advanced User Interface

- Responsive chatbot interface.
- Dark and light modes.
- Chat history during the current session.
- Search conversations.
- Delete conversations.
- New chat functionality.
- Suggested medical questions.
- Markdown-formatted responses.
- Backend connection status.
- Loading indicators.

### Medical References

- Source-based answer generation.
- Medical document citations.
- Publisher information.
- Document page numbers.
- Original medical source links.

### Medical Safety

- Educational medical guidance.
- Instructions to avoid personalized diagnosis.
- Restrictions on medication prescriptions and dosages.
- Insufficient evidence handling.
- Citation validation.
- Healthcare professional consultation reminders.

---

## 3. Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| CSS3 | User interface styling |
| Axios | API communication |
| Lucide React | UI icons |
| Framer Motion | User interface animations |
| React Markdown | AI response formatting |
| Python | Backend development |
| FastAPI | REST API development |
| Uvicorn | Backend server |
| Google Gemini API | Large Language Model |
| ChromaDB | Vector database |
| Sentence Transformers | Text embeddings |
| Multilingual E5 Small | Embedding model |
| PyMuPDF | PDF text extraction |
| Python Dotenv | Environment variable management |
| Git and GitHub | Version control |

---

## 4. System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Query Embedding]
    D --> E[ChromaDB Vector Database]
    E --> F[Relevant Medical Documents]
    F --> G[Prompt Construction]
    G --> H[Google Gemini LLM]
    H --> I[Citation Validation]
    I --> J[Formatted Medical Response]
    J --> B

    K[Medical PDF Documents] --> L[Text Extraction]
    L --> M[Data Cleaning and Chunking]
    M --> N[Medical Source Review]
    N --> O[Embedding Generation]
    O --> E
```

---

## 5. Application Workflow

### Step 1 – Medical Document Collection

Medical PDF documents related to Chronic Kidney Disease are collected for processing and source review.

### Step 2 – Text Extraction

PyMuPDF extracts text from medical PDF documents while preserving source filenames and page numbers.

### Step 3 – Data Preprocessing

Extracted medical text is cleaned and divided into smaller chunks.

| Parameter | Value |
|-----------|-------|
| Chunk Size | 250 words |
| Chunk Overlap | 50 words |
| Text Storage | JSON |
| Source Registry | CSV |

### Step 4 – Embedding Generation

Medical text chunks are converted into numerical vector representations using the Sentence Transformers embedding model.

```text
intfloat/multilingual-e5-small
```

### Step 5 – Vector Storage

Generated embeddings and document metadata are stored in ChromaDB.

### Step 6 – Semantic Retrieval

When a user asks a question, the application converts the question into an embedding and retrieves up to three relevant medical text chunks using cosine similarity.

### Step 7 – Response Generation

The retrieved medical information and user question are provided to the Gemini API to generate an educational response.

### Step 8 – Citation Validation

The backend checks the citation identifiers and returns the generated answer along with available medical references.

---

## 6. Project Structure

```text
KidneyCare-AI-Chatbot/
│
├── backend/
│   ├── main.py
│   ├── rag_chatbot.py
│   └── retriever.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Welcome.jsx
│   │   │   └── Message.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── translations.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── ingestion/
│   ├── extract_pdf.py
│   ├── prepare_dataset.py
│   └── embeddings.py
│
├── data/                 # Generated locally
│   ├── raw_pdfs/
│   ├── extracted_text/
│   └── processed/
│
├── vector_db/            # Generated locally
├── .env                  # Local configuration
├── .gitignore
├── requirements.txt
├── test_gemini.py
└── README.md
```

The .env file, medical datasets, vector database and virtual environment are excluded from version control.

---

## 7. Installation and Setup

### Prerequisites

Install the following software.

- Python 3.11
- Node.js 24
- npm
- Git
- Google Gemini API key
- Medical PDF documents authorized for processing

### Step 1 – Clone the Repository

```bash
git clone https://github.com/vallerivmadhanchowdary-wq/KidneyCare-AI-Chatbot.git
```

```bash
cd KidneyCare-AI-Chatbot
```

### Step 2 – Create a Python Virtual Environment

```bash
python -m venv venv
```

Activate the virtual environment in Windows PowerShell.

```powershell
.\venv\Scripts\Activate.ps1
```

For Linux or macOS, use the following command.

```bash
source venv/bin/activate
```

### Step 3 – Install Backend Dependencies

```bash
python -m pip install -r requirements.txt
```

Install the additional vector database and embedding dependencies.

```bash
python -m pip install chromadb==1.5.9 sentence-transformers==6.3.0
```

### Step 4 – Configure Gemini API

Create a `.env` file inside the root directory.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_available_gemini_model
```

Generate an API key using Google AI Studio.

https://aistudio.google.com/

Keep API credentials private and never upload them to GitHub.

### Step 5 – Prepare the Medical Dataset

Create the following directory.

```text
data/raw_pdfs/
```

Place authorized medical PDF documents inside this folder.

Run the PDF extraction script.

```bash
python ingestion/extract_pdf.py
```

Run the dataset preprocessing script.

```bash
python ingestion/prepare_dataset.py
```

The following files will be generated locally.

```text
data/extracted_text/ckd_dataset.json
data/processed/cleaned_dataset.json
data/processed/chunks.json
data/processed/source_registry.csv
```

### Step 6 – Review Medical Sources

Open the generated `source_registry.csv` file and complete the following information.

- Source filename
- Publisher
- Country
- Publication date
- Original source URL
- License information
- Review status

Set the review status to `approved` only after verifying the source and its permitted usage.

### Step 7 – Generate Embeddings

```bash
python ingestion/embeddings.py
```

This creates the local ChromaDB vector database.

Confirm that the total number of stored chunks is greater than zero before starting the backend.

### Step 8 – Start the Backend

```bash
python -m uvicorn main:app --app-dir backend --reload
```

Backend URL

http://127.0.0.1:8000

API Documentation

http://127.0.0.1:8000/docs

### Step 9 – Install Frontend Dependencies

Open another terminal inside the project root directory.

```bash
cd frontend
```

```bash
npm install
```

### Step 10 – Start the Frontend

```bash
npm run dev
```

Open the application in your browser.

http://localhost:5173

---

## 8. API Documentation

### Check Backend Status

**Method:** GET

**Endpoint:** `/`

#### Response

```json
{
  "message": "CKD Medical Chatbot API"
}
```

### Ask a Medical Question

**Method:** POST

**Endpoint:** `/query`

#### Request

```json
{
  "question": "What is chronic kidney disease?"
}
```

#### Example Response Structure

```json
{
  "question": "What is chronic kidney disease?",
  "answer": "Generated educational response with supporting citations and medical references."
}
```

The response depends on the available medical documents and Gemini API output.

---

## 9. Application Demonstration

The following workflow demonstrates the main features of KidneyCare AI.

1. Launch the frontend and backend servers.
2. Open the KidneyCare AI homepage.
3. Select a preferred language.
4. Enter a question about Chronic Kidney Disease.
5. Submit the question.
6. The application retrieves relevant medical documents.
7. Gemini generates an educational response.
8. The application displays the answer and available references.
9. Users can search previous conversations or start a new chat.

### Sample Questions

- What is chronic kidney disease?
- What are the risk factors of CKD?
- What are the symptoms of CKD?
- How is kidney function tested?
- What is dialysis?
- What is the purpose of an eGFR test?
- What are the stages of CKD?

### Sample Retrieval Result

During local retrieval testing, the development vector database contained 18 medical text chunks.

**Input Question**

```text
What is CKD?
```

**Retrieved Documents**

| Reference | Document | Page |
|-----------|----------|------|
| S1 | ICMR_CKD_Workflow.pdf | 1 |
| S2 | ICMR_CKD_Workflow.pdf | 1 |
| S3 | Peritoneal_Dialysis.pdf | 1 |

The first two results represent separate text chunks from the same document page. Retrieval results depend on the indexed medical dataset.

---

## 10. Testing and Validation

The application has undergone local functional checks using the development environment.

| Test Case | Result |
|-----------|--------|
| Frontend production build | Passed |
| PDF text extraction using a sample PDF | Passed |
| Dataset chunking | Passed |
| Source registry generation | Passed |
| Local semantic document retrieval | Passed |
| Backend root endpoint | Passed |
| Missing question request validation | Passed |
| Valid citation handling | Passed |
| Invalid citation handling | Passed |
| Insufficient evidence response handling | Passed |
| Unsafe request response handling | Passed |

Backend response-handling tests used simulated Gemini responses and retrieval results. These checks validate application logic. Clinical accuracy and comprehensive live-model evaluation remain future work.

### Manual Testing

The application can also be evaluated using the following scenarios.

| Test Scenario | Expected Behaviour |
|---------------|-------------------|
| Enter a CKD-related question | Display an educational response |
| Submit an empty question | Prevent submission |
| Switch dark mode | Update application appearance |
| Change language | Update supported interface text |
| Create a new chat | Open a new conversation |
| Delete a conversation | Remove the selected conversation |
| Search chat history | Display matching conversations |
| Request a personal prescription | Provide a consultation reminder |
| Ask an unsupported question | Indicate insufficient evidence |
| Disconnect the backend | Display an error message |

---

## 11. Known Limitations

- The application requires an active internet connection for Gemini API access.
- Gemini API usage is subject to availability and rate limits.
- Response quality depends on the available medical documents.
- The current medical knowledge base has limited indexed content.
- AI-generated responses may contain inaccuracies.
- Citation validation checks reference identifiers and cannot guarantee factual correctness.
- Chat history is stored temporarily in React state.
- Previous conversation context is not sent to the language model.
- Some interface elements and fallback messages remain in English.
- Scanned medical PDFs require additional OCR processing.
- The application has not undergone clinical validation.
- User authentication and permanent chat storage are currently unavailable.

---

## 12. Security and Privacy

- API credentials are managed using environment variables.
- Sensitive configuration files are excluded through `.gitignore`.
- The vector database is stored locally.
- Chat conversations are maintained temporarily in browser memory.
- Users are advised to avoid sharing sensitive personal medical information.
- User questions and retrieved medical passages are transmitted to the Gemini API for response generation.

---

## 13. Future Enhancements

- MongoDB integration for persistent chat history.
- Node.js and Express.js application services.
- User registration and authentication.
- Voice-based medical question answering.
- Text-to-speech functionality.
- Medical document upload and analysis.
- Improved multilingual support.
- Expanded medical knowledge base.
- Advanced answer evaluation and hallucination detection.
- Automated testing and continuous integration.
- Cloud deployment.
- Medical expert review and validation.

---

## 14. Code0 Usage Experience

Code0-specific development activities have not yet been documented for this version of the application.

---

## 15. Medical Disclaimer

KidneyCare AI is developed for educational and awareness purposes only.

The application is not intended to diagnose medical conditions, prescribe medication or replace professional healthcare consultation.

Users should consult qualified healthcare professionals for medical diagnosis, treatment and personalized medical guidance.

---

## 16. Developer

**Madhan Chowdary**

Artificial Intelligence and Machine Learning

GITAM University, Bengaluru

### Project Repository

[KidneyCare AI - GitHub](https://github.com/vallerivmadhanchowdary-wq/KidneyCare-AI-Chatbot)

---

## 17. Acknowledgements

- Google Gemini
- Hugging Face
- ChromaDB
- FastAPI
- React.js
- Sentence Transformers
- PyMuPDF
- Medical research organizations and educational resource providers

---

**KidneyCare AI – Making kidney health information more accessible through Artificial Intelligence.**
