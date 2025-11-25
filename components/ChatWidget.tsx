import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { generateChatResponse } from '../services/geminiService';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hey there! I\'m Ace 🤖. Need help finding a game or have a question? Ask away!', timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    const responseText = await generateChatResponse(userMsg.text);
    
    setMessages(prev => [...prev, {
        role: 'model',
        text: responseText,
        timestamp: new Date()
    }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
            fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all hover:scale-110
            ${isOpen ? 'bg-red-500 rotate-90' : 'bg-brand-accent rotate-0'}
        `}
      >
        {isOpen ? <X size={24} className="text-white" /> : <MessageCircle size={24} className="text-black fill-black" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[90vw] sm:w-[380px] h-[500px] bg-[#181b21] border border-gray-700 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          
          {/* Header */}
          <div className="bg-[#0f1115] p-4 flex items-center gap-3 border-b border-gray-800">
            <div className="bg-brand-accent/20 p-2 rounded-lg">
                <Bot size={20} className="text-brand-accent" />
            </div>
            <div>
                <h3 className="font-bold text-white">U-Support</h3>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-xs text-gray-400">Online</span>
                </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[#111318]">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`
                        max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed
                        ${msg.role === 'user' 
                            ? 'bg-brand-accent text-black rounded-tr-none' 
                            : 'bg-[#2a2e36] text-gray-200 rounded-tl-none'}
                    `}>
                        {msg.text}
                    </div>
                </div>
            ))}
            {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-[#2a2e36] p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin text-brand-accent" />
                        <span className="text-xs text-gray-400">Ace is thinking...</span>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-[#0f1115] border-t border-gray-800">
            <div className="relative">
                <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Type your message..."
                    className="w-full bg-[#181b21] text-white text-sm rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-1 focus:ring-brand-accent border border-gray-700"
                />
                <button 
                    onClick={handleSend}
                    disabled={isLoading || !inputText.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-brand-accent rounded-lg text-black hover:bg-brand-accentHover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send size={16} />
                </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};