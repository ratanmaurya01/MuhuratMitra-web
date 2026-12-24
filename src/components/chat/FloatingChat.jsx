
"use client";

import { useState } from "react";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "नमस्ते! 🙏 मैं आपका MuhuratMitra AI Assistant हूँ। आप मुझसे क्या जानना चाहते हैं?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();
    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) {
        throw new Error("Unable to get response");
      }

      const result = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: result.reply || result.message || "माफ कीजिए, अभी जवाब नहीं मिल पाया।",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "अभी सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद प्रयास करें।",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100]">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[calc(100vw-32px)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-[#EADCC8] bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-[#632D22] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl">
                ✨
              </div>
              <div>
                <h3 className="font-semibold">MuhuratMitra AI</h3>
                <p className="text-xs text-white/70">
                  आपका धार्मिक सहायक
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl text-white/80 hover:text-white"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#FFFCF5] p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    item.role === "user"
                      ? "rounded-br-sm bg-[#632D22] text-white"
                      : "rounded-bl-sm border border-[#EFE3D2] bg-white text-[#3F211B]"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-xs text-[#92766A]">
                AI जवाब तैयार कर रहा है...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-[#EFE3D2] bg-white p-3"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="अपना सवाल पूछें..."
              className="min-w-0 flex-1 rounded-xl border border-[#EADCC8] px-3 py-3 text-sm outline-none focus:border-[#A65B42]"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              className="rounded-xl bg-[#632D22] px-4 py-3 text-white transition hover:bg-[#80402F] disabled:opacity-50"
            >
              ➤
            </button>
          </form>
        </div>
      )}
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open AI chat"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#632D22] text-2xl text-white shadow-xl ring-4 ring-[#632D22]/10 transition hover:scale-105 hover:bg-[#80402F]"
      >
        {isOpen ? "×" : "✦"}
      </button>
    </div>
  );
}

