import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, RotateCcw, ChevronRight } from 'lucide-react';
import { chatbotPresets, queryChatbotResponse } from '../data/portfolioData';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! Ask me about Vishal's featured projects (EstateIQ AI, AgriConnect, AdiBot, Voice Notes), tech stack, or internship availability.",
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const responseText = queryChatbotResponse(query);
      setMessages((prev) => [...prev, { sender: 'bot', text: responseText }]);
      setIsTyping(false);
    }, 320);
  };

  const handleClear = () => {
    setMessages([
      {
        sender: 'bot',
        text: 'Conversation cleared. Ask about projects, skills, education, or contact details.',
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!isOpen && (
        <button
          id="chat-toggle-btn"
          type="button"
          onClick={() => setIsOpen(true)}
          className="px-3.5 py-2.5 rounded-xl bg-[#171419] hover:bg-[#1E1A21] text-[#F5F2F6] border border-[#2B242E] hover:border-[#D97789]/60 shadow-xl shadow-black/50 flex items-center gap-2 transition-colors"
          aria-label="Open portfolio assistant"
          title="Ask about Vishal's work"
        >
          <Bot className="w-4 h-4 text-[#D97789]" />
          <span className="text-xs font-mono hidden sm:inline">Ask Assistant</span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="w-[92vw] sm:w-[390px] h-[480px] rounded-2xl bg-[#171419] border border-[#2B242E] shadow-2xl shadow-black/80 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#0D0B0E] border-b border-[#2B242E] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#171419] border border-[#2B242E] flex items-center justify-center text-[#D97789]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-display font-bold text-[#F5F2F6]">
                    Portfolio Assistant
                  </div>
                  <div className="text-[10px] font-mono text-[#A39BA8]">
                    Quick Q&amp;A
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 rounded-md text-[#A39BA8] hover:text-[#F5F2F6] hover:bg-[#171419] transition-colors"
                  aria-label="Reset conversation"
                  title="Clear chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md text-[#A39BA8] hover:text-[#F5F2F6] hover:bg-[#171419] transition-colors"
                  aria-label="Close assistant"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-md bg-[#0D0B0E] border border-[#2B242E] flex items-center justify-center text-[#D97789] shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[84%] px-3.5 py-2.5 rounded-xl leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-[#D97789]/20 text-[#F5F2F6] border border-[#D97789]/40 rounded-tr-none'
                        : 'bg-[#0D0B0E] border border-[#2B242E] text-[#A39BA8] rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-6 h-6 rounded-md bg-[#0D0B0E] border border-[#2B242E] flex items-center justify-center text-[#C88A73] shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="text-[11px] font-mono text-[#A39BA8] pl-8">
                  Thinking...
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Presets */}
            <div className="px-3 py-2 bg-[#0D0B0E] border-t border-[#2B242E] overflow-x-auto whitespace-nowrap">
              <div className="flex gap-1.5">
                {chatbotPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSend(preset)}
                    className="px-2.5 py-1 rounded-md bg-[#171419] hover:border-[#D97789]/50 border border-[#2B242E] text-[11px] text-[#A39BA8] hover:text-[#F5F2F6] transition-colors shrink-0 inline-flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3 text-[#D97789]" />
                    <span>{preset}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-[#171419] border-t border-[#2B242E] flex items-center gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask about projects, skills..."
                aria-label="Ask a question about Vishal's portfolio"
                className="flex-1 bg-[#0D0B0E] border border-[#2B242E] focus:border-[#D97789] rounded-lg px-3 py-2 text-xs text-[#F5F2F6] placeholder-[#938A9A] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2 rounded-lg bg-gradient-to-r from-[#D97789] to-[#C88A73] text-[#0D0B0E] hover:brightness-105 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
