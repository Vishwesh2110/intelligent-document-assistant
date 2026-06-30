from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
import ollama
import tempfile
import os

# ── App setup ────────────────────────────────────────────────────────────────
app = FastAPI(title="Intelligent Document Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

vector_store = None


# ── Request schema ────────────────────────────────────────────────────────────
class QuestionRequest(BaseModel):
    question: str


# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/health")
async def health_check():
    return {
        "status": "online",
        "document_loaded": vector_store is not None
    }


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    global vector_store

    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        content = await file.read()
        tmp.write(content)
        tmp_path = tmp.name

    try:
        # Step 1 — Extract text
        loader = PyPDFLoader(tmp_path)
        documents = loader.load()

        # Step 2 — Split into chunks
        splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=100
        )
        chunks = splitter.split_documents(documents)

        # Step 3 — Embed and store
        embeddings = HuggingFaceEmbeddings(
            model_name="all-MiniLM-L6-v2"
        )
        vector_store = Chroma.from_documents(chunks, embeddings)

        return {
            "message": "PDF processed successfully.",
            "chunks_created": len(chunks),
            "pages": len(documents)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        os.unlink(tmp_path)


@app.post("/ask")
async def ask_question(request: QuestionRequest):
    global vector_store

    if vector_store is None:
        raise HTTPException(
            status_code=400,
            detail="No document uploaded yet. Please upload a PDF first."
        )

    try:
        # Step 1 — Retrieve relevant chunks
        retriever = vector_store.as_retriever(
            search_kwargs={"k": 5}
        )
        docs = retriever.invoke(request.question)
        context = "\n\n".join([doc.page_content for doc in docs])

        # Step 2 — Build prompt for Ollama
        prompt = f"""You are a helpful assistant that answers questions based only on the provided document context.
If the answer is not in the context, say "I couldn't find that information in the document."
Be concise and direct.

Document context:
{context}

Question: {request.question}

Answer:"""

        # Step 3 — Get answer from Gemma via Ollama
        response = ollama.chat(
            model="llama3.2:3b",
            messages=[{"role": "user", "content": prompt}]
        )
        answer = response["message"]["content"]

        return {
            "answer": answer,
            "sources": [
                {
                    "page": doc.metadata.get("page", "unknown"),
                    "preview": doc.page_content[:200]
                }
                for doc in docs
            ]
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))