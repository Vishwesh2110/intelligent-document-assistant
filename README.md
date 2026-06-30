# 📄 Intelligent Document Assistant

A full-stack RAG (Retrieval-Augmented Generation) chatbot that lets you upload any PDF and ask questions about its content. Built with a React frontend and FastAPI backend, using local LLMs via Ollama — no OpenAI API key needed.

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![LangChain](https://img.shields.io/badge/LangChain-000000?style=flat)
![Ollama](https://img.shields.io/badge/Ollama-local%20LLM-blue)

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
Ollama (llama3.2:3b) synthesizes a real answer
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
| Embeddings | HuggingFace all-MiniLM-L6-v2 (free, local) |
| LLM | Ollama llama3.2:3b (free, local) |
| PDF Parsing | PyPDF |

## 📁 Project Structure

```
intelligent-document-assistant/
├── backend/
│   ├── main.py              # FastAPI app — upload, embed, query
│   └── requirements.txt     # Python dependencies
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
- Ollama installed and running (https://ollama.com)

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

### 3. Pull the LLM (one-time download ~2GB)
```bash
ollama pull llama3.2:3b
```

Make sure the Ollama app is running — you should see a llama 🦙 icon in your menu bar (top right of screen). It runs silently in the background, no terminal needed for it.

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
1. Make sure Ollama is running (llama icon in menu bar)
2. Start both terminals as shown above
3. Go to http://localhost:5173
4. Click **Choose file** and select any PDF
5. Click **Upload** and wait for the processing confirmation
6. Type a specific question in the chat box and press Enter or click Ask
7. The assistant answers using only the document's content, with source page numbers

## 🎯 Key Features
- 100% free — no OpenAI or paid API keys needed
- Local LLM — all processing happens on your machine, no data leaves your device
- Source attribution — every answer shows which page it came from
- Any PDF — works with resumes, research papers, textbooks, reports

## 👤 Author
**Vishwesh** — 3rd year CSE student at SVPCET, Nagpur
GitHub: https://github.com/Vishwesh2110