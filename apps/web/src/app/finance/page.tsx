"use client";

import { useState } from "react";
import { Wallet, CheckCircle2, FileText, ArrowRight, ShieldCheck, Download } from "lucide-react";

export default function FinancePage() {
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePayment = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
    }, 2000);
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Wallet className="w-8 h-8 text-emerald-600" /> Finance & Fees
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Manage your tuition, payments, and receipts securely.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2">
          {/* Active Invoice */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Invoice #INV-2026-892</div>
                <h2 className="text-xl font-bold text-slate-800">Semester 4 Tuition Fee</h2>
              </div>
              <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border ${paid ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-orange-50 text-orange-600 border-orange-200'}`}>
                {paid ? 'PAID' : 'PENDING'}
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="font-medium text-slate-600">Base Tuition</div>
                  <div className="font-bold text-slate-900">₹1,00,000</div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="font-medium text-slate-600">Library & Lab Fees</div>
                  <div className="font-bold text-slate-900">₹15,000</div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="font-medium text-slate-600">Exam Registration</div>
                  <div className="font-bold text-slate-900">₹5,000</div>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div className="font-black text-slate-900 text-lg">Total Amount</div>
                  <div className="font-black text-emerald-600 text-3xl">₹1,20,000</div>
                </div>
              </div>

              {!paid ? (
                <button 
                  onClick={handlePayment}
                  disabled={paying}
                  className="w-full py-4 rounded-xl font-black text-white text-lg flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20"
                >
                  {paying ? 'Processing via Stripe...' : 'Pay ₹1,20,000 Now'} <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <div className="w-full py-4 rounded-xl font-black text-emerald-700 bg-emerald-50 flex items-center justify-center gap-2 border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" /> Payment Successful
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
           {/* Payment History */}
           <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
             <FileText className="w-5 h-5 text-slate-400" /> Previous Receipts
           </h3>
           <div className="space-y-3">
             {[3, 2, 1].map((sem) => (
               <div key={sem} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between hover:border-blue-300 cursor-pointer transition-colors group">
                 <div>
                   <div className="font-bold text-slate-800">Semester {sem}</div>
                   <div className="text-xs text-slate-500 font-medium mt-1">₹1,15,000 • Paid</div>
                 </div>
                 <Download className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
               </div>
             ))}
           </div>
           
           <div className="mt-8 bg-slate-50 p-4 rounded-2xl border border-slate-200">
             <ShieldCheck className="w-6 h-6 text-slate-400 mb-2" />
             <h4 className="font-bold text-slate-700 text-sm mb-1">Secure Checkout</h4>
             <p className="text-xs text-slate-500 font-medium">All transactions are processed securely via CampusOS Enterprise Gateway (Stripe/Razorpay).</p>
           </div>
        </div>

      </div>
    </div>
  );
}
