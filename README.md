# 📄 Intelligent Document Assistant

A full-stack RAG (Retrieval-Augmented Generation) chatbot that lets you upload any PDF and ask questions about its content. Built with a React frontend and FastAPI backend, using HuggingFace's free Inference API — no OpenAI key, no paid services.

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![LangChain](https://img.shields.io/badge/LangChain-000000?style=flat)
![HuggingFace](https://img.shields.io/badge/HuggingFace-FFD21E?style=flat&logo=huggingface&logoColor=black)

## 🚀 Live Demo
> Coming soon — deploying on Vercel + Render

## 🧠 How It Works

```
User uploads PDF
      ↓
PyPDF extracts text → LangChain splits into chunks
      ↓
HuggingFace (all-MiniLM-L6-v2) converts chunks → vectors
      ↓
ChromaDB stores vectors
      ↓
User asks a question → question converted to vector
      ↓
ChromaDB finds top 5 most similar chunks
      ↓
HuggingFace Inference API (Llama-3.1-8B-Instruct) synthesizes an answer
      ↓
React UI displays answer + source pages
```

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Python FastAPI |
| RAG Framework | LangChain |
| Vector Store | ChromaDB |
| Embeddings | HuggingFace all-MiniLM-L6-v2 (free) |
| LLM | HuggingFace Inference API — Llama-3.1-8B-Instruct (free) |
| PDF Parsing | PyPDF |

## 📁 Project Structure

```
intelligent-document-assistant/
├── backend/
│   ├── main.py              # FastAPI app — upload, embed, query
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # HF_TOKEN (not committed to git)
├── frontend/
│   ├── src/
│   │   └── App.jsx          # React UI — upload + chat interface
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## ⚙️ Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- A free HuggingFace account and access token (https://huggingface.co/settings/tokens)

### 1. Clone the repo
```bash
git clone https://github.com/Vishwesh2110/intelligent-document-assistant.git
cd intelligent-document-assistant
```

### 2. Create and activate virtual environment
```bash
python3.11 -m venv venv
source venv/bin/activate
```

### 3. Set up your HuggingFace token
Create a file at backend/.env with the following content:
```
HF_TOKEN=hf_your_token_here
```

### 4. Running the app (requires 2 terminals open simultaneously)

**Terminal 1 — Start the backend:**
```bash
source venv/bin/activate
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Keep this terminal running. You should see:
```
INFO: Uvicorn running on http://127.0.0.1:8000
INFO: Application startup complete.
```

**Terminal 2 — Start the frontend:**
```bash
cd frontend
npm install
npm run dev
```

Keep this terminal running. You should see:
```
VITE ready in xxx ms
Local: http://localhost:5173/
```

### 5. Open the app
Visit http://localhost:5173 in your browser.

> Every time you want to run the project, you need both terminals running at the same time.

## 💡 Usage
1. Start both terminals as shown above
2. Go to http://localhost:5173
3. Click Choose file and select any PDF
4. Click Upload and wait for the processing confirmation
5. Type a specific question in the chat box and press Enter or click Ask
6. The assistant answers using only the document's content, with source page numbers

## 🎯 Key Features
- 100% free — no OpenAI or paid API keys needed
- Source attribution — every answer shows which page it came from
- Any PDF — works with resumes, research papers, textbooks, reports
- Cloud-deployable — no local GPU or heavy compute required

## 👤 Author
**Vishwesh** — 3rd year CSE student at SVPCET, Nagpur
GitHub: https://github.com/Vishwesh2110