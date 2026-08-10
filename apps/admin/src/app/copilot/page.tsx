"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Brain, Bot, Send, Search, Database, BookOpen, Clock, BotMessageSquare } from "lucide-react";

export default function CopilotPage() {
  const [activeTab, setActiveTab] = useState("CHAT");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'ASSISTANT', content: 'Hello! I am the CampusOS Enterprise AI Copilot. How can I assist you with your academic operations today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if(!message.trim()) return;
    const userMsg = message;
    setMessage("");
    setMessages(prev => [...prev, { role: 'USER', content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, userId: 'usr-1' })
      });
      const data = await res.json();
      if(data.success) {
        setMessages(prev => [...prev, { role: 'ASSISTANT', content: data.data.reply }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ASSISTANT', content: 'Simulation Error: Could not reach the AI Engine. Is the AI microservice running on port 4004?' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonGen = async () => {
    setMessages(prev => [...prev, { role: 'USER', content: 'Generate a lesson plan for Data Structures (Bloom Level: Apply)' }]);
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/ai/generate-lesson`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId: 'subj-1', facultyId: 'fac-1', topicName: 'Binary Trees', bloomLevel: 'APPLY' })
      });
      const data = await res.json();
      if(data.success) {
        setMessages(prev => [...prev, { 
          role: 'ASSISTANT', 
          content: `**Lesson Plan Generated:**\n\nObjective: ${data.data.contentJson.objective}\n\nActivities: ${data.data.contentJson.activities.join(', ')}\n\nAssessment: ${data.data.contentJson.assessment}` 
        }]);
      }
    } catch(e) {}
    setLoading(false);
  }

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-slate-950 text-slate-300 -m-8">
      {/* Sidebar - RAG & Tools */}
      <div className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-black text-white flex items-center gap-2 tracking-tight">
            <Sparkles className="w-6 h-6 text-violet-500" /> AI Copilot
          </h2>
          <div className="mt-4 flex bg-slate-950 rounded-xl p-1">
            <button 
              onClick={() => setActiveTab('CHAT')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'CHAT' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Chat
            </button>
            <button 
              onClick={() => setActiveTab('RAG')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'RAG' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Knowledge
            </button>
          </div>
        </div>

        {activeTab === 'CHAT' ? (
          <div className="p-4 flex-1 overflow-y-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 px-2">Quick Actions</div>
            <button onClick={handleLessonGen} className="w-full text-left p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-all mb-2 flex items-center gap-3 group">
              <div className="bg-violet-500/20 p-2 rounded-lg group-hover:bg-violet-500/30 transition-colors">
                <BookOpen className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Generate Lesson Plan</div>
                <div className="text-xs text-slate-400">Bloom's Taxonomy aligned</div>
              </div>
            </button>
            <button onClick={() => setMessage("What is the late fee policy for hostel? ")} className="w-full text-left p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-all flex items-center gap-3 group">
              <div className="bg-emerald-500/20 p-2 rounded-lg group-hover:bg-emerald-500/30 transition-colors">
                <Database className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Query Knowledge Base</div>
                <div className="text-xs text-slate-400">Search institutional policies</div>
              </div>
            </button>
          </div>
        ) : (
          <div className="p-6 flex-1 overflow-y-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Enterprise RAG Settings</div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-4">
              <Database className="w-6 h-6 text-indigo-400 mb-2" />
              <h3 className="font-bold text-white text-sm mb-1">Vector Store Status</h3>
              <p className="text-xs text-slate-400">0 documents indexed.</p>
              <button className="mt-3 w-full bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold py-2 rounded-lg transition-colors">
                Upload New Policy Document
              </button>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Documents uploaded here will be chunked, embedded, and pushed to the vector database. The AI Copilot will automatically cite these documents when answering staff and student queries.
            </p>
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative bg-gradient-to-br from-slate-950 to-slate-900">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="p-6 border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white">Enterprise Copilot</h2>
              <div className="text-xs text-violet-400 flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span> SYSTEM ONLINE
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-4 max-w-4xl mx-auto ${m.role === 'USER' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center ${m.role === 'USER' ? 'bg-slate-800' : 'bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20'}`}>
                {m.role === 'USER' ? <Search className="w-5 h-5 text-slate-400" /> : <BotMessageSquare className="w-5 h-5 text-white" />}
              </div>
              <div className={`flex flex-col ${m.role === 'USER' ? 'items-end' : 'items-start'}`}>
                <div className={`px-6 py-4 rounded-3xl whitespace-pre-wrap leading-relaxed text-sm ${
                  m.role === 'USER' 
                    ? 'bg-slate-800 text-slate-200 rounded-tr-sm' 
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 rounded-tl-sm backdrop-blur-sm'
                }`}>
                  {m.content}
                </div>
                <div className="text-[10px] text-slate-500 mt-2 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-4 max-w-4xl mx-auto">
              <div className="w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-600">
                <BotMessageSquare className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="px-6 py-4 rounded-3xl bg-slate-900/80 border border-slate-800 text-slate-300 rounded-tl-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{animationDelay: '0ms'}}></span>
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{animationDelay: '150ms'}}></span>
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{animationDelay: '300ms'}}></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800/50">
          <div className="max-w-4xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Ask Copilot to retrieve a policy, analyze student performance, or generate a syllabus..."
              className="w-full bg-slate-900 border border-slate-700 text-white pl-6 pr-14 py-4 rounded-2xl outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all shadow-xl"
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl transition-colors shadow-lg shadow-violet-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center text-[10px] text-slate-500 mt-4 font-mono uppercase tracking-widest">
            AI responses are generated based on the Enterprise RAG Knowledge Base.
          </div>
        </div>
      </div>
    </div>
  );
}
