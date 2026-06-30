import { useState } from "react"

const BACKEND_URL = "http://localhost:8000"

export default function App() {
  const [file, setFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState("")
  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [docLoaded, setDocLoaded] = useState(false)

  const handleUpload = async () => {
    if (!file) return
    setUploadStatus("Uploading and processing PDF...")
    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await fetch(`${BACKEND_URL}/upload`, {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (res.ok) {
        setUploadStatus(`✅ ${data.message} (${data.chunks_created} chunks, ${data.pages} pages)`)
        setDocLoaded(true)
      } else {
        setUploadStatus(`❌ Error: ${data.detail}`)
      }
    } catch {
      setUploadStatus("❌ Could not reach backend. Is it running?")
    }
  }

  const handleAsk = async () => {
    if (!question.trim() || !docLoaded) return
    const userMsg = { role: "user", text: question }
    setMessages(prev => [...prev, userMsg])
    setQuestion("")
    setLoading(true)

    try {
      const res = await fetch(`${BACKEND_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg.text }),
      })
      const data = await res.json()
      const botMsg = {
        role: "bot",
        text: res.ok ? data.answer : `❌ ${data.detail}`,
        sources: res.ok ? data.sources : [],
      }
      setMessages(prev => [...prev, botMsg])
    } catch {
      setMessages(prev => [...prev, { role: "bot", text: "❌ Could not reach backend." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center px-4 py-10">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">📄 Intelligent Document Assistant</h1>
        <p className="text-gray-400">Upload a PDF and ask questions about its content</p>
      </div>

      {/* Upload Section */}
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl p-6 mb-6 border border-gray-800">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Step 1 — Upload your PDF</h2>
        <div className="flex gap-3">
          <input
            type="file"
            accept=".pdf"
            onChange={e => setFile(e.target.files[0])}
            className="flex-1 text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
          />
          <button
            onClick={handleUpload}
            disabled={!file}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
          >
            Upload
          </button>
        </div>
        {uploadStatus && (
          <p className="mt-3 text-sm text-gray-400">{uploadStatus}</p>
        )}
      </div>

      {/* Chat Section */}
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl border border-gray-800 flex flex-col" style={{ minHeight: "400px" }}>
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-gray-200">Step 2 — Ask questions</h2>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto" style={{ maxHeight: "400px" }}>
          {messages.length === 0 && (
            <p className="text-gray-600 text-sm text-center mt-16">
              Upload a PDF above, then ask anything about it.
            </p>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-200"
              }`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-gray-700">
                    <p className="text-xs text-gray-500 mb-1">Sources:</p>
                    {msg.sources.map((s, j) => (
                      <p key={j} className="text-xs text-gray-500">Page {s.page + 1}: {s.preview}...</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 rounded-2xl px-4 py-3 text-sm text-gray-400">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800 flex gap-3">
          <input
            type="text"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAsk()}
            placeholder={docLoaded ? "Ask a question about your document..." : "Upload a PDF first..."}
            disabled={!docLoaded}
            className="flex-1 bg-gray-800 rounded-xl px-4 py-2 text-sm text-gray-200 placeholder-gray-600 border border-gray-700 focus:outline-none focus:border-blue-500 disabled:opacity-50"
          />
          <button
            onClick={handleAsk}
            disabled={!docLoaded || !question.trim()}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl text-sm font-medium transition-colors"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  )
}