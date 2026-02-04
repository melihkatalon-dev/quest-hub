"use client";
import { useState } from "react"; // Düzeltilen yer burası

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input) return;
    setLoading(true);
    setResponse(""); 

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setResponse(data.reply);
    } catch (error) {
      console.error(error);
      setResponse("Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <h1 className="text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Quest Hub AI
      </h1>
      
      <div className="w-full max-w-lg space-y-4">
        <textarea
          className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-purple-500 text-white shadow-lg"
          rows={3}
          placeholder="Oyun önerisi iste veya bir görev sor..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        <button
          onClick={sendMessage}
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl font-bold transition disabled:opacity-50"
        >
          {loading ? "Büyü yapılıyor..." : "Gönder"}
        </button>

        {response && (
          <div className="mt-6 p-6 bg-gray-900 rounded-xl border border-gray-700 shadow-2xl">
            <h3 className="font-bold text-purple-400 mb-2">Cevap:</h3>
            <p className="whitespace-pre-wrap leading-relaxed">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}