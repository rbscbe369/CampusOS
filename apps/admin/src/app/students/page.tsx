"use client";

import { useEffect, useState } from "react";
import { Plus, CheckCircle2, UserCircle2, ArrowRight, X } from "lucide-react";

interface Passport {
  id: string;
  globalStudentId: string;
  firstName: string;
  lastName: string;
  currentStatus: string;
  createdAt: string;
}

export default function StudentsPage() {
  const [passports, setPassports] = useState<Passport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [governmentId, setGovernmentId] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/student/passports`)
      .then((res) => {
        if (!res.ok) throw new Error("API Connection Failed");
        return res.json();
      })
      .then((data) => {
        setPassports(data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend not detected, falling back to Demo Mode for UI testing");
        // FALLBACK FOR UI DEMO MODE
        setPassports([
          { id: "1", globalStudentId: "CS23-001", firstName: "Aarav", lastName: "Patel", currentStatus: "ACTIVE", createdAt: new Date().toISOString() },
          { id: "2", globalStudentId: "CS23-002", firstName: "Diya", lastName: "Sharma", currentStatus: "ACTIVE", createdAt: new Date().toISOString() },
          { id: "3", globalStudentId: "CS23-003", firstName: "Rohan", lastName: "Gupta", currentStatus: "ALUMNI", createdAt: new Date().toISOString() }
        ]);
        setError(null);
        setLoading(false);
      });
  }, []);

  const handleMintPassport = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/student/passports`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName,
        dateOfBirth: new Date(dob).toISOString(),
        identityJson: { governmentId }
      })
    });
    
    if (res.ok) {
      const newPassport = await res.json();
      setPassports([newPassport, ...passports]);
      setIsModalOpen(false);
      setFirstName("");
      setLastName("");
      setDob("");
      setGovernmentId("");
    }
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Global Student Passport</h1>
          <p className="text-slate-500">Identity Engine & Demographics Vault</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Mint New Passport
        </button>
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center border-2 border-dashed rounded-xl border-slate-200">
          <div className="animate-pulse flex items-center gap-3 text-slate-400">
            <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
            Loading Identity Vault...
          </div>
        </div>
      ) : passports.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed rounded-xl border-slate-200 bg-slate-50/50">
          <UserCircle2 className="w-16 h-16 text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-700">No Passports Minted</h3>
          <p className="text-slate-500 mt-1 max-w-sm text-center">Click the button above to mint the first student identity onto the global ledger.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {passports.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <UserCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg leading-tight">{p.firstName} {p.lastName}</h3>
                    <p className="text-sm font-medium text-blue-600">{p.globalStudentId}</p>
                  </div>
                </div>
                <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3" />
                  {p.currentStatus}
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Minted: {new Date(p.createdAt).toLocaleDateString()}
                </span>
                <button className="text-blue-600 font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View 360 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mint Passport Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">Mint Global Identity</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleMintPassport} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                <input 
                  type="text" 
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="e.g. John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                <input 
                  type="text" 
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="e.g. Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                <input 
                  type="date" 
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Government ID / SSN</label>
                <input 
                  type="text" 
                  value={governmentId}
                  onChange={(e) => setGovernmentId(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="e.g. XXX-XX-XXXX"
                />
              </div>
              
              <div className="pt-4 mt-2 border-t border-slate-100 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
                >
                  Generate DIG-COS ID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
