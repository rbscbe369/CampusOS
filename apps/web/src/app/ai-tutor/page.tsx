"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, BookOpen } from "lucide-react";

export default function AITutorPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello Aarav! I'm your Enterprise AI Tutor. I have access to your CS23 course materials, syllabi, and lecture notes. How can I help you study today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `Based on your "Database Management Systems" syllabus (Module 3: Normalization), Boyce-Codd Normal Form (BCNF) is a slightly stronger version of the Third Normal Form (3NF). \n\nA table is in BCNF if and only if for every one of its non-trivial functional dependencies X → Y, X is a superkey.\n\nWould you like me to generate a practice problem for you?` 
      }]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen md:h-full bg-white">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between bg-white z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-900 tracking-tight">AI Knowledge Tutor</h1>
            <p className="text-xs text-slate-500 font-medium">Context: Semester 3 Computer Science</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
           <BookOpen className="w-4 h-4 text-slate-400" />
           <span className="text-xs font-bold text-slate-600">3,492 Documents Indexed</span>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-indigo-600 text-white'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[85%] ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}>
                <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 mt-1">
                 <Bot className="w-5 h-5" />
               </div>
               <div className="p-4 rounded-2xl bg-white border border-slate-200 rounded-tl-none shadow-sm">
                 <div className="flex gap-1.5 items-center h-5">
                   <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"></div>
                   <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{animationDelay: '0.1s'}}></div>
                   <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{animationDelay: '0.2s'}}></div>
                 </div>
               </div>
             </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200 pb-safe md:pb-4">
        <div className="max-w-3xl mx-auto relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about BCNF normal forms..."
            className="w-full bg-slate-100 border-none rounded-full pl-6 pr-14 py-4 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-2 top-2 bottom-2 aspect-square rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
