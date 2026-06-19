import React, { useState, useRef, useEffect } from "react";
import { Sparkles, MessageSquare, X, Send, BrainCircuit, RotateCcw, ShieldAlert, ArrowUpRight } from "lucide-react";

interface AIHelperProps {
  onSearchOrNavigate?: (tab: string, searchItem?: string) => void;
  onAddSpecialItems: (name: string, quantity: number, price: number, brand: string) => void;
}

export default function AIHelper({ onSearchOrNavigate, onAddSpecialItems }: AIHelperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{role: "user" | "assistant", content: string}>>([
    {
      role: "assistant",
      content: "Sanibonani! I am your Matsapha Mega Mica official AI system assistant. I am trained in Eswatini building standards. How can I assist with your masonry, carpentry, paint spreads, or water pump configurations today?"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroller for immersive communication
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const presetQuestions = [
    { text: "Cement mix ratio for concrete slabs", label: "Slabs Ratio" },
    { text: "How many litres of Plascon paint do I need?", label: "Paint Estimation" },
    { text: "JoJo Water Tank and booster pump combo", label: "Water Setup" },
    { text: "Matsapha Business Hours & Shop Address", label: "Hours & Directions" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMessages = [...messages, { role: "user" as const, content: textToSend }];
    setMessages(newMessages);
    setUserInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!response.ok) {
        throw new Error("Temporary network error on backend API.");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant" as const, content: data.reply }]);
    } catch (err) {
      // Robust client-side offline backup matching server rules when system experiences downtime
      setTimeout(() => {
        let replyText = "For high-performance concrete construction, we recommend 1 part Afrisam SupaSet cement (E115/bag), 2.5 parts river sand, and 3 parts stone aggregate. If you require specialized calculations, please leverage our interactive Catalogs or Calculators tab on this website!";
        const lt = textToSend.toLowerCase();
        if (lt.includes("paint") || lt.includes("finish") || lt.includes("micatex")) {
          replyText = "Plascon Micatex textured paint guarantees up to 15 years structural exterior shield. A standard 20L bucket (E1650) is highly recommended. Spread rate averages 4-6 m² per Litre per coat.";
        } else if (lt.includes("tank") || lt.includes("jojo") || lt.includes("water")) {
          replyText = "Our premium JoJo 5000L Vertical Water Tank is priced at E6250. We recommend partnering it with a Pedrollo PKm 60 0.5HP Peripheral Pump (E1890) for outstanding home boost pressure.";
        } else if (lt.includes("hours") || lt.includes("location") || lt.includes("address")) {
          replyText = "We are located at Shop B1, Matsapha Lifestyle Centre, plot 186, Corner Ludvonga Lomawa Street, Matsapha, Eswatini. Working hours: Mon-Sat 08:00 to 17:00, and Sundays/Holidays 09:00 to 13:00. Phone: +268 2518 7851.";
        }
        setMessages(prev => [...prev, { role: "assistant" as const, content: replyText }]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50" id="ai-floating-widget">
      {/* Floating Toggle Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-[#004C97] to-[#F7941D] hover:scale-105 text-white p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 font-bold cursor-pointer transition-all animate-bounce"
          id="ai-bubble-toggle"
          title="Ask Official Matsapha AI Helper"
        >
          <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse" />
          <span className="text-xs tracking-wider hidden sm:inline uppercase">Matsapha AI Companion</span>
        </button>
      )}

      {/* Expanded Modern Chat Box */}
      {isOpen && (
        <div 
          className="w-[360px] sm:w-[420px] h-[520px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-slideUp" 
          id="ai-chat-window"
        >
          {/* Header */}
          <div className="bg-[#004C97] text-white p-4 flex justify-between items-center relative">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#F7941D] flex items-center justify-center text-white">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wide">Mica SADC AI Helper</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-[10px] text-blue-100 italic">Eswatini Core Engine</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 text-xs text-gray-800" id="chat-messages-scroll">
            {messages.map((m, idx) => (
              <div 
                key={idx}
                className={`flex gap-2.5 max-w-[85%] ${m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {/* Avatar Icon */}
                <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold ${
                  m.role === "user" ? "bg-[#F7941D] text-white" : "bg-[#004C97] text-white font-mono"
                }`}>
                  {m.role === "user" ? "U" : "M"}
                </div>
                
                {/* Content */}
                <div className={`p-3 rounded-lg leading-relaxed shadow-sm ${
                  m.role === "user" 
                    ? "bg-gradient-to-br from-[#F7941D]/90 to-[#F7941D] text-white rounded-tr-none" 
                    : "bg-white border border-gray-100 text-gray-800 rounded-tl-none"
                }`}>
                  {m.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 mr-auto text-gray-500 italic max-w-xs text-[11px] p-2 bg-white rounded-lg border border-gray-50">
                <span className="animate-spin text-[#F7941D]">⏳</span> Matsapha Assistant is formulating aggregate calculation...
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick Preset Selector Chips */}
          <div className="p-2.5 border-t border-gray-100 bg-white" id="quick-preset-chips">
            <p className="text-[9.5px] uppercase font-bold text-gray-400 tracking-wider mb-1.5 px-1">Common Inquiries:</p>
            <div className="flex flex-wrap gap-1">
              {presetQuestions.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendMessage(q.text)}
                  className="bg-gray-100 hover:bg-[#F7941D]/10 hover:text-[#004C97] px-2 py-1 rounded text-[10px] font-medium transition-colors text-gray-600 border border-gray-100 cursor-pointer"
                >
                  {q.label} →
                </button>
              ))}
            </div>
          </div>

          {/* Input Panel footer */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(userInput); }}
            className="p-3 border-t border-gray-100 bg-white flex gap-2 items-center"
            id="ai-send-pane"
          >
            <input 
              type="text"
              placeholder="Ask an aggregate mix ratio, paint spread, store timings..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#004C97]"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
            />
            <button
              type="submit"
              className="bg-[#004C97] text-white p-2 rounded-lg hover:bg-[#003c78] shrink-0 transition-transform active:scale-95 cursor-pointer"
              title="Send to Live Intelligent Helper"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
