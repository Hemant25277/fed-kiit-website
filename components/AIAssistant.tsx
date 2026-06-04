"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Bot } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

const DigitalEye = dynamic(() => import("./EvilEye"), { ssr: false });

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([
    { role: "ai", content: "Hi! I'm the FED AI Assistant. How can I help you navigate the startup ecosystem today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { 
          role: "ai", 
          content: "That's a great question! FED KIIT offers incubation, mentorship, and funding opportunities for ideas just like that. Would you like to check out our upcoming events?" 
        },
      ]);
    }, 1500);
  };

  return (
    <>
      {/* Floating Orb Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full flex items-center justify-center text-white cursor-pointer group"
            style={{
              background: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
              boxShadow: "0 10px 30px rgba(139,92,246,0.4)",
            }}
          >
            {/* Pulse rings */}
            <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-[ping_2.5s_ease-in-out_infinite]" />
            <div className="absolute inset-[-8px] rounded-full border border-white/10 animate-[ping_3s_ease-in-out_infinite]" />
            
            <Sparkles size={24} className="group-hover:scale-110 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Interface Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-8 right-8 z-[100] w-[380px] max-w-[calc(100vw-2rem)] flex flex-col overflow-hidden"
            style={{
              height: "550px",
              maxHeight: "calc(100vh - 4rem)",
              background: "rgba(10, 14, 28, 0.85)",
              backdropFilter: "blur(40px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "24px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(139, 92, 246, 0.2)",
            }}
          >
            {/* AI Digital Core Header */}
            <div className="w-full h-48 relative flex items-center justify-center shrink-0 border-b border-white/10 bg-black overflow-hidden z-10 group">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[350px] z-0 pointer-events-auto">
                <DigitalEye 
                  eyeColor="#3B82F6" 
                  intensity={1.2} 
                  glowIntensity={0.8} 
                  flameSpeed={0.5} 
                  pupilFollow={1.5} 
                  noiseScale={0.8}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1c] via-[#0a0e1c]/40 to-transparent pointer-events-none z-10" />
              
              {/* Header Details */}
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border-2 border-fed-blue/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] bg-black">
                  <Image src="/fed-logo.png" alt="Wolf Avatar" width={40} height={40} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>FED AI Core</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-[pulse_1.5s_ease-in-out_infinite]" style={{ boxShadow: "0 0 10px #3B82F6" }} />
                    <span className="text-xs text-blue-300 font-medium tracking-wide">System Online</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-white/70 hover:text-white bg-black/40 hover:bg-black/60 transition-colors backdrop-blur-md z-20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === "user" 
                        ? "bg-fed-orange text-white rounded-br-sm" 
                        : "bg-white/10 text-white/90 rounded-bl-sm border border-white/5"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3 border border-white/5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              <form onSubmit={handleSend} className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about startups, events..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-white/30 focus:outline-none focus:border-fed-purple/50 focus:bg-white/10 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-1 top-1 bottom-1 aspect-square rounded-full flex items-center justify-center text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: input.trim() ? "linear-gradient(135deg, #8B5CF6, #3B82F6)" : "rgba(255,255,255,0.1)" }}
                >
                  <Send size={16} className={input.trim() ? "translate-x-[-1px] translate-y-[1px]" : ""} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
