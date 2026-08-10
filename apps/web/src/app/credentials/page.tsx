"use client";

import { Fingerprint, CheckCircle2, ShieldCheck, GraduationCap, RefreshCw } from "lucide-react";

export default function CredentialsPage() {
  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
          <Fingerprint className="w-8 h-8 text-indigo-600" /> Digital Wallet & Credentials
        </h1>
        <p className="text-slate-500 mt-2 font-medium">Your government-verified identity and national academic credits.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* DigiLocker Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
               DigiLocker Integration
            </h2>
            <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> Connected
            </div>
          </div>
          
          <div className="p-6 flex-grow">
            <p className="text-sm text-slate-500 font-medium mb-6">
              Your CampusOS account is securely linked to the national DigiLocker framework. Your verified documents are stored below.
            </p>
            
            <div className="space-y-4">
               {/* Document 1 */}
               <div className="border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                   <ShieldCheck className="w-6 h-6 text-blue-600" />
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900">Aadhaar Card</h3>
                   <div className="text-xs text-slate-500 font-medium">UIDAI • Verified Oct 2024</div>
                 </div>
               </div>

               {/* Document 2 */}
               <div className="border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                   <ShieldCheck className="w-6 h-6 text-blue-600" />
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900">Class XII Marksheet</h3>
                   <div className="text-xs text-slate-500 font-medium">CBSE • Verified Oct 2024</div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* ABC Credits Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
               Academic Bank of Credits
            </h2>
            <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> Synced
            </div>
          </div>
          
          <div className="p-6 flex-grow flex flex-col justify-center items-center text-center">
            <div className="w-24 h-24 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
               <GraduationCap className="w-12 h-12" />
            </div>
            
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Total Accumulated Credits</div>
            <div className="text-6xl font-black text-slate-900 mb-4">120</div>
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 w-full text-sm font-medium text-slate-600">
              ABC ID: <span className="font-bold font-mono text-slate-900 ml-2">492-918-384-012</span>
            </div>
          </div>
          
          <div className="p-4 border-t border-slate-100 bg-slate-50">
             <button className="w-full py-3 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-700 transition-colors flex items-center justify-center gap-2">
               <RefreshCw className="w-4 h-4" /> Sync Latest Credits
             </button>
          </div>
        </div>

      </div>
    </div>
  );
}
