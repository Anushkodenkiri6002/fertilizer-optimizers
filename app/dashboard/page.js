"use client";
import { useState } from "react";

export default function Dashboard() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]);

 const sendMessage = async () => {
  if (!input.trim()) return;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setChat((prev) => [...prev, { user: input, bot: data.reply }]);
    setInput("");

  } catch (error) {
    console.error("Chat error:", error);
    setChat((prev) => [...prev, { user: input, bot: "Error connecting to AI." }]);
  }
};


return (
  <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1120] text-white flex flex-col">
    
    {/* Header */}
    <div className="border-b border-white/10 p-4 flex items-center gap-3">
      <div className="text-2xl">🌾</div>
      <div>
        <h1 className="text-xl font-semibold">Fertilizer AI Assistant</h1>
        <p className="text-sm text-gray-400">Sustainable farming advisor</p>
      </div>
    </div>

    {/* Chat Area */}
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
      {chat.length === 0 && (
        <div className="text-center text-gray-400 mt-20">
          Ask about eco-friendly fertilizers, soil health, or crop nutrition 🌱
        </div>
      )}

      {chat.map((msg, i) => (
        <div key={i} className="space-y-4">
          
          {/* User Message */}
          <div className="flex justify-end">
            <div className="bg-green-600/80 backdrop-blur px-4 py-2 rounded-2xl max-w-[75%] shadow-md">
              <p className="text-sm text-white"><b>You</b></p>
              <p>{msg.user}</p>
            </div>
          </div>

          {/* AI Message */}
          <div className="flex justify-start">
            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-2xl max-w-[75%] border border-white/10 shadow-md">
              <p className="text-sm text-green-400"><b>AI Assistant</b></p>
              <p className="text-gray-200">{msg.bot}</p>
            </div>
          </div>

        </div>
      ))}
    </div>

    {/* Input Area */}
    <div className="border-t border-white/10 p-4 bg-black/30 backdrop-blur">
      <div className="flex gap-3 items-center">
        <input
          className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about sustainable fertilizer use..."
        />
        <button
          onClick={sendMessage}
          className="bg-green-600 hover:bg-green-500 transition px-5 py-3 rounded-xl font-medium shadow-lg"
        >
          Send
        </button>
      </div>
    </div>

  </div>
);

}
