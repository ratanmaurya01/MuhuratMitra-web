"use client";

import { useEffect, useRef, useState } from "react";

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "नमस्ते! 🙏 मैं आपका MuhuratMitra AI Assistant हूँ।\n\nआप मुझसे विवाह मुहूर्त, पंचांग, व्रत, त्योहार, शुभ समय और धार्मिक जानकारी के बारे में पूछ सकते हैं।",
};

const QUICK_QUESTIONS = [
  "आज का शुभ मुहूर्त बताएं",
  "विवाह मुहूर्त कब है?",
  "आज का पंचांग बताएं",
  "एकादशी व्रत कब है?",
];

const DUMMY_RESPONSES = [
  {
    keywords: ["मुहूर्त", "शुभ समय", "शुभ मुहूर्त"],
    reply:
      "🙏 शुभ मुहूर्त जानने के लिए आपका स्थान और कार्य की जानकारी महत्वपूर्ण होती है।\n\nविवाह, गृह प्रवेश, नामकरण और अन्य मांगलिक कार्यों के लिए अलग-अलग मुहूर्त देखे जाते हैं।\n\nसटीक जानकारी के लिए अपना शहर और कार्य बताएं।",
  },
  {
    keywords: ["विवाह", "शादी", "लग्न"],
    reply:
      "💍 विवाह मुहूर्त निकालने के लिए वर-वधू की जन्म कुंडली, नक्षत्र और पंचांग का ध्यान रखा जाता है।\n\nविवाह के लिए शुभ तिथि, वार, नक्षत्र और लग्न का चयन महत्वपूर्ण होता है।",
  },
  {
    keywords: ["पंचांग", "तिथि", "आज"],
    reply:
      "🙏 पंचांग में मुख्य रूप से पांच अंग होते हैं:\n\n1. तिथि\n2. वार\n3. नक्षत्र\n4. योग\n5. करण\n\nइनके आधार पर दिन के शुभ और अशुभ समय का निर्धारण किया जाता है।",
  },
  {
    keywords: ["व्रत", "एकादशी", "उपवास"],
    reply:
      "🌸 व्रत और उपवास भारतीय धार्मिक परंपरा का महत्वपूर्ण हिस्सा हैं।\n\nएकादशी व्रत भगवान विष्णु को समर्पित माना जाता है। इसकी सही तिथि और पारण समय स्थानीय पंचांग के अनुसार देखना चाहिए।",
  },
  {
    keywords: ["त्योहार", "फेस्टिवल", "पर्व"],
    reply:
      "🎉 भारत में त्योहारों की तिथि मुख्यतः चंद्र पंचांग और धार्मिक परंपराओं के अनुसार निर्धारित होती है।\n\nआप जिस त्योहार के बारे में जानना चाहते हैं उसका नाम बताएं।",
  },
  {
    keywords: ["कुंडली", "राशि", "जन्म"],
    reply:
      "✨ जन्म कुंडली व्यक्ति के जन्म समय, जन्म तिथि और जन्म स्थान के आधार पर बनाई जाती है।\n\nकुंडली में लग्न, राशि, ग्रहों की स्थिति और विभिन्न भावों का अध्ययन किया जाता है।",
  },
];

const getDummyResponse = (message) => {
  const query = message.toLowerCase();

  const matchedResponse = DUMMY_RESPONSES.find((item) =>
    item.keywords.some((keyword) => query.includes(keyword))
  );

  return (
    matchedResponse?.reply ||
    "🙏 आपका प्रश्न बहुत अच्छा है!\n\nमैं MuhuratMitra AI Assistant हूँ। अभी मेरा Demo Mode चल रहा है। जल्द ही मैं पंचांग, मुहूर्त, व्रत और धार्मिक जानकारी के लिए अधिक विस्तृत उत्तर दे सकूँगा।"
  );
};

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Dummy message handler
  const sendMessage = (e, customMessage) => {
    e?.preventDefault();

    const text = (customMessage ?? message).trim();

    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: text,
      },
    ]);

    setMessage("");
    setLoading(true);

    // Dummy response delay
    setTimeout(() => {
      const reply = getDummyResponse(text);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply,
        },
      ]);

      setLoading(false);
    }, 1000);
  };

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setMessage("");
  };


  return (
    <div className="fixed bottom-2 right-5 z-[9999] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className=" flex h-[min(580px,calc(100dvh-110px))] w-[calc(100vw-32px)] max-w-[320px]
         flex-col overflow-hidden rounded-2xl border border-[#EADCC8]
          bg-white shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-[#632D22] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl">
                ✨
              </div>
              <div>
                <h3 className="font-semibold">
                  MuhuratMitra AI
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-white/75">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  आपका धार्मिक सहायक
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearChat}
                title="Clear chat"
                className="text-sm text-white/75 transition hover:text-white"
              >
                <span className="text-lg">↻</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="text-2xl leading-none text-white/80 hover:text-white"
              >
                ×
              </button>
            </div>
          </div>

          {/* Demo Notice */}
          <div className="shrink-0 border-b border-[#EFE3D2] bg-[#FFF7E9] px-4 py-2 text-center text-xs text-[#92766A]">
            ✨ AI Assistant Demo Mode
          </div>


          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#FFFCF5] p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${item.role === "user"
                  ? "justify-end"
                  : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6 ${item.role === "user"
                    ? "rounded-br-sm bg-[#632D22] text-white"
                    : "rounded-bl-sm border border-[#EFE3D2] bg-white text-[#3F211B] shadow-sm"
                    }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {/* Loading */}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#EFE3D2] bg-white px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#A65B42]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#A65B42] [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#A65B42] [animation-delay:300ms]" />
                  <span className="ml-1 text-xs text-[#92766A]">
                    जवाब तैयार हो रहा है...
                  </span>

                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="shrink-0 bg-[#FFFCF5] px-4 pb-3">

              <p className="mb-2 text-xs font-medium text-[#92766A]">
                कुछ पूछकर देखें
              </p>

              <div className="flex flex-wrap gap-2">
                {QUICK_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(null, question)}
                    className="rounded-full border border-[#EADCC8] bg-white px-3 py-2 text-xs text-[#632D22] transition hover:border-[#A65B42] hover:bg-[#FFF7E9] disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}


          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex shrink-0 items-center gap-2 border-t border-[#EFE3D2] bg-white p-3"
          >
            <input
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="अपना सवाल पूछें..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-[#EADCC8] px-3 py-3 text-sm text-[#3F211B] outline-none transition placeholder:text-[#B49B8D] focus:border-[#A65B42] disabled:bg-gray-50"
            />


            <button
              type="submit"
              disabled={!message.trim() || loading}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center
               rounded-xl bg-[#632D22] text-lg text-white transition hover:bg-[#80402F]
                disabled:cursor-not-allowed disabled:opacity-40"
            >
              ➤
            </button>
          </form>

          {/* Footer */}
          <div className="shrink-0 bg-white pb-2 text-center text-[10px] text-[#B49B8D]">
            MuhuratMitra • धार्मिक जानकारी के लिए आपका साथी
          </div>

        </div>
      )}

      {/* Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#632D22] 
        text-2xl text-white shadow-xl ring-4 ring-[#632D22]/10 transition 
        duration-200 hover:scale-105 hover:bg-[#80402F] active:scale-95"
      >
        {isOpen ? "×" : "✦"}
      </button>

    </div>
  );
}
