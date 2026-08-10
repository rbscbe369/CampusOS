"use client";

import { useState, useEffect } from "react";
import { Users, Filter, Plus, Phone, Mail, MoreVertical, Building } from "lucide-react";

export default function LeadManagementPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admissions/leads/institution/inst-123`)
      .then(res => res.json())
      .then(data => {
        if(data && Array.isArray(data)) setLeads(data);
        setLoading(false);
      }).catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const moveLead = async (id: string, newStatus: string) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admissions/leads/${id}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });
    fetchLeads();
  };

  const columns = [
    { id: "NEW", title: "New Inquiries", color: "bg-blue-50 border-blue-200 text-blue-800" },
    { id: "CONTACTED", title: "Contacted", color: "bg-amber-50 border-amber-200 text-amber-800" },
    { id: "INTERVIEW", title: "Interviewing", color: "bg-purple-50 border-purple-200 text-purple-800" },
    { id: "OFFERED", title: "Offer Extended", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto h-[calc(100vh-80px)] flex flex-col">
      <div className="flex items-center justify-between mb-8 shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" /> Admissions CRM Pipeline
          </h1>
          <p className="text-slate-500 mt-2">Track and convert prospective student inquiries into enrollments.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-slate-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm">
            <Plus className="w-5 h-5" /> Add Lead
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {columns.map(col => (
          <div key={col.id} className="min-w-[320px] w-[320px] flex flex-col bg-slate-50/50 rounded-2xl border border-slate-200 p-4">
            <div className={`px-4 py-2 rounded-lg font-bold text-sm mb-4 border ${col.color} flex justify-between items-center`}>
              <span>{col.title}</span>
              <span className="bg-white/50 px-2 py-0.5 rounded-full text-xs">
                {leads.filter(l => l.status === col.id).length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {leads.filter(l => l.status === col.id).map(lead => (
                <div key={lead.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900 text-base">{lead.firstName} {lead.lastName}</h3>
                    <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  
                  <div className="space-y-1 mb-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Mail className="w-3.5 h-3.5" /> {lead.email || 'No email'}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone className="w-3.5 h-3.5" /> {lead.phone || 'No phone'}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                      {lead.source}
                    </span>
                    <select 
                      value={lead.status}
                      onChange={(e) => moveLead(lead.id, e.target.value)}
                      className="text-xs bg-slate-50 border-none text-slate-600 cursor-pointer font-medium outline-none hover:bg-slate-100 px-2 py-1 rounded"
                    >
                      {columns.map(c => <option key={c.id} value={c.id}>Move to {c.title}</option>)}
                      <option value="ENROLLED">Mark as Enrolled</option>
                      <option value="REJECTED">Mark as Rejected</option>
                    </select>
                  </div>
                </div>
              ))}

              {leads.filter(l => l.status === col.id).length === 0 && !loading && (
                <div className="text-center p-6 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm font-medium">
                  No leads in this stage
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
