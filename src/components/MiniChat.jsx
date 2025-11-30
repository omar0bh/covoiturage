import { useState, useEffect, useRef } from "react";
import { Send, X, Check } from "lucide-react";
import { THEME } from "../constants/theme";

export default function MiniChat({ driver, onClose, onConfirm }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Bonjour ! Je suis intéressé par votre trajet.", sender: "me", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Mock driver status (random for now)
  const isOnline = true;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    const msg = {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, msg]);
    setNewMessage("");

    // Simulate driver response after a delay
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        text: "Bonjour ! Oui, il me reste de la place.",
        sender: "driver",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  return (
    <div className={`fixed bottom-4 right-4 w-80 ${THEME.primary} rounded-2xl shadow-2xl border border-teal-800 overflow-hidden flex flex-col z-50 animate-in slide-in-from-bottom-5 duration-300 font-sans`}>
      {/* Header */}
      <div className="bg-teal-800/30 p-4 flex justify-between items-center shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold text-lg shadow-inner">
              {driver?.name?.charAt(0) || "D"}
            </div>
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${isOnline ? "bg-green-500" : "bg-red-500"}`}></span>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">{driver?.name}</h3>
            <p className="text-teal-100 text-xs flex items-center gap-1">
              {isOnline ? "En ligne" : "Hors ligne"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-200 hover:text-white flex items-center justify-center transition"
            title="Refuser"
          >
            <X size={16} />
          </button>
          <button
            onClick={onConfirm}
            className="w-8 h-8 rounded-full bg-green-500/20 hover:bg-green-500/40 text-green-200 hover:text-white flex items-center justify-center transition"
            title="Confirmer"
          >
            <Check size={16} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-grow h-80 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[80%] ${msg.sender === "me" ? "self-end items-end" : "self-start items-start"
              }`}
          >
            <div
              className={`px-4 py-2 rounded-2xl text-sm shadow-sm ${msg.sender === "me"
                ? "bg-white text-teal-900 rounded-br-none font-medium"
                : "bg-[#f3ead6] text-teal-900 border border-teal-600/30 rounded-bl-none font-medium"
                }`}
            >
              {msg.text}
            </div>
            <span className="text-[10px] text-teal-50 mt-1 px-1 opacity-80">
              {msg.time}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-teal-800/20 border-t border-teal-700/50 flex gap-2 items-center backdrop-blur-sm">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Votre message..."
          className="flex-grow bg-white/10 text-white text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/30 transition placeholder-teal-200/70"
        />
        <button
          onClick={handleSendMessage}
          disabled={!newMessage.trim()}
          className="bg-white text-teal-700 p-2 rounded-full hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-md transform active:scale-95"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
