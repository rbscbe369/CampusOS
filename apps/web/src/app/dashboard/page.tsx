"use client";

import { Calendar, Clock, BookOpen, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
  const upcomingClasses = [
    { name: "Data Structures & Algorithms", time: "10:00 AM - 11:30 AM", room: "LT-1", type: "Lecture" },
    { name: "Database Management Systems", time: "12:00 PM - 02:00 PM", room: "Lab-3", type: "Practical" },
    { name: "Linear Algebra", time: "03:00 PM - 04:00 PM", room: "LT-4", type: "Tutorial" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Good morning, Aarav 👋</h1>
        <p className="text-slate-500 mt-2 font-medium">B.Tech Computer Science • Semester 3</p>
      </header>

      {/* Critical Alerts */}
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-4 mb-8">
        <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-orange-900">Tuition Fee Due</h3>
          <p className="text-sm text-orange-700 mt-1">Your semester 4 tuition fee of ₹1,20,000 is due in 5 days.</p>
          <Link href="/finance" className="text-sm font-bold text-orange-600 hover:text-orange-800 mt-2 inline-flex items-center gap-1">
            Pay now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Timetable / Upcoming */}
        <div className="md:col-span-2">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" /> Today's Schedule
            </h2>
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Thursday, 12 Oct</span>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {upcomingClasses.map((cls, i) => (
                <div key={i} className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className="w-2 h-12 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{cls.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-slate-500 mt-1 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {cls.time}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                      <span>Room {cls.room}</span>
                    </div>
                  </div>
                  <div className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded-lg uppercase tracking-wider">
                    {cls.type}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats & AI Tutor */}
        <div className="space-y-6">
          <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-20">
               <BookOpen className="w-24 h-24" />
             </div>
             <div className="relative z-10">
               <h3 className="text-blue-200 font-bold mb-1">Current CGPA</h3>
               <div className="text-5xl font-black mb-4">8.74</div>
               <p className="text-sm text-blue-100 font-medium">Top 15% of your cohort. Keep it up!</p>
             </div>
          </div>

          <Link href="/ai-tutor" className="block bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-purple-500/20 hover:scale-[1.02] transition-transform">
             <h3 className="font-bold mb-2 flex items-center gap-2">Ask AI Tutor ✨</h3>
             <p className="text-sm text-indigo-100 mb-4 font-medium">Stuck on an assignment? Get instant explanations tailored to your syllabus.</p>
             <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-sm inline-flex items-center gap-2">
               Start Session <ArrowRight className="w-4 h-4" />
             </div>
          </Link>
        </div>

      </div>
    </div>
  );
}
