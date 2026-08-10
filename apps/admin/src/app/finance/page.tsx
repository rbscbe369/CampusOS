'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function FinanceDashboard() {
  const [activeTab, setActiveTab] = useState<'receivable' | 'payable'>('receivable');
  
  // Receivables State
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [outstandingDues, setOutstandingDues] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState({ invoiceId: '', amount: '', paymentMethod: 'CREDIT_CARD', transactionId: '' });

  // Payables State
  const [expenses, setExpenses] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [pendingPayables, setPendingPayables] = useState(0);
  const [isLogExpenseOpen, setIsLogExpenseOpen] = useState(false);
  const [isPayVendorOpen, setIsPayVendorOpen] = useState(false);
  
  const [expenseForm, setExpenseForm] = useState({ vendorId: '', categoryId: '', invoiceNumber: '', amount: '', taxAmount: '', dueDate: '', description: '' });
  const [vendorPaymentForm, setVendorPaymentForm] = useState({ expenseId: '', amount: '', paymentMethod: 'BANK_TRANSFER', transactionId: '', voucherNumber: '', voucherUrl: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    // Hardcoding institutionId for v1 prototype
    const institutionId = 'inst-123';
    
    try {
      // Fetch Receivables
      const resInv = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/invoices`);
      const invJson = await resInv.json();
      const invData = invJson.data || [];
      setInvoices(invData);

      let revenue = 0, dues = 0;
      invData.forEach((inv: any) => {
        revenue += inv.amountPaid || 0;
        dues += (inv.totalAmount - (inv.amountPaid || 0));
      });
      setTotalRevenue(revenue);
      setOutstandingDues(dues);

      // Fetch Payables
      const [resExp, resVen, resCat] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/expenses?institutionId=${institutionId}`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/expenses/vendors?institutionId=${institutionId}`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/expenses/categories?institutionId=${institutionId}`)
      ]);
      
      const expData = (await resExp.json()).data || [];
      setExpenses(expData);
      setVendors((await resVen.json()).data || []);
      setCategories((await resCat.json()).data || []);

      let totalExp = 0, pending = 0;
      expData.forEach((e: any) => {
        totalExp += e.totalAmount;
        const paidSoFar = e.transactions?.reduce((sum: number, tx: any) => sum + tx.amount, 0) || 0;
        pending += (e.totalAmount - paidSoFar);
      });
      setTotalExpenses(totalExp);
      setPendingPayables(pending);

    } catch (err) {
      console.error('Failed to fetch finance data', err);
    }
    setLoading(false);
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentForm)
      });
      setIsModalOpen(false);
      setPaymentForm({ invoiceId: '', amount: '', paymentMethod: 'CREDIT_CARD', transactionId: '' });
      fetchData();
    } catch (err) {
      alert('Failed to process student payment');
    }
  };

  const handleLogExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...expenseForm, institutionId: 'inst-123' })
      });
      setIsLogExpenseOpen(false);
      setExpenseForm({ vendorId: '', categoryId: '', invoiceNumber: '', amount: '', taxAmount: '', dueDate: '', description: '' });
      fetchData();
    } catch (err) {
      alert('Failed to log expense');
    }
  };

  const handlePayVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/finance/expenses/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vendorPaymentForm)
      });
      setIsPayVendorOpen(false);
      setVendorPaymentForm({ expenseId: '', amount: '', paymentMethod: 'BANK_TRANSFER', transactionId: '', voucherNumber: '', voucherUrl: '' });
      fetchData();
    } catch (err) {
      alert('Failed to process vendor payment');
    }
  };

  if (loading) return <div className="p-8 text-slate-500 font-medium">Loading Finance Portal...</div>;

  return (
    <div className="p-8 font-sans max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 m-0">Finance & Billing</h1>
          <p className="text-slate-500 mt-2">Manage student fees, institutional expenses, and vouchers.</p>
        </div>
        
        {/* Actions based on Active Tab */}
        {activeTab === 'receivable' ? (
          <div className="flex gap-4">
            <button className="bg-white text-slate-700 border border-slate-300 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50">
              Generate Invoice
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-indigo-700"
            >
              Receive Payment
            </button>
          </div>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLogExpenseOpen(true)}
              className="bg-white text-slate-700 border border-slate-300 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50"
            >
              Log Expense
            </button>
            <button 
              onClick={() => setIsPayVendorOpen(true)}
              className="bg-rose-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-rose-700"
            >
              Pay Vendor
            </button>
          </div>
        )}
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-6 border-b border-slate-200 mb-8">
        <button 
          onClick={() => setActiveTab('receivable')}
          className={cn("pb-3 text-sm font-bold uppercase tracking-wider transition-colors relative", 
            activeTab === 'receivable' ? "text-indigo-600" : "text-slate-400 hover:text-slate-700"
          )}
        >
          Accounts Receivable
          {activeTab === 'receivable' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full" />}
        </button>
        <button 
          onClick={() => setActiveTab('payable')}
          className={cn("pb-3 text-sm font-bold uppercase tracking-wider transition-colors relative", 
            activeTab === 'payable' ? "text-rose-600" : "text-slate-400 hover:text-slate-700"
          )}
        >
          Accounts Payable
          {activeTab === 'payable' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600 rounded-t-full" />}
        </button>
      </div>

      {/* ---------------- RECEIVABLES TAB ---------------- */}
      {activeTab === 'receivable' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Revenue</div>
              <div className="text-4xl font-extrabold text-emerald-600">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Outstanding Dues</div>
              <div className="text-4xl font-extrabold text-indigo-600">${outstandingDues.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Invoices</div>
              <div className="text-4xl font-extrabold text-slate-800">{invoices.length}</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="p-4 font-semibold uppercase tracking-wider">Invoice #</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Student</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Fee Type</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-right">Amount</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-right">Balance</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-sm font-medium text-indigo-600">{inv.invoiceNumber}</td>
                    <td className="p-4">
                      <div className="font-medium text-slate-800">{inv.student?.firstName} {inv.student?.lastName}</div>
                      <div className="text-xs text-slate-500">{inv.student?.admissionNumber}</div>
                    </td>
                    <td className="p-4 text-sm text-slate-600">{inv.feeStructure?.feeTemplate?.name || 'Standard Fee'}</td>
                    <td className="p-4 text-sm font-medium text-slate-800 text-right">
                      ${inv.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-800 text-right">
                      ${(inv.totalAmount - (inv.amountPaid || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-center">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                        inv.status === 'PAID' ? "bg-emerald-100 text-emerald-700" :
                        inv.status === 'PARTIAL' ? "bg-amber-100 text-amber-700" :
                        "bg-rose-100 text-rose-700"
                      )}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {invoices.length === 0 && (
                  <tr><td colSpan={6} className="p-8 text-center text-slate-500">No student invoices found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------------- PAYABLES TAB ---------------- */}
      {activeTab === 'payable' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Expenditures</div>
              <div className="text-4xl font-extrabold text-slate-800">${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Pending Payables</div>
              <div className="text-4xl font-extrabold text-rose-600">${pendingPayables.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Logged Bills</div>
              <div className="text-4xl font-extrabold text-slate-800">{expenses.length}</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="p-4 font-semibold uppercase tracking-wider">Vendor / Bill #</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Category</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Due Date</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-right">Total</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-right">Balance</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => {
                  const paid = exp.transactions?.reduce((sum: number, tx: any) => sum + tx.amount, 0) || 0;
                  const balance = exp.totalAmount - paid;
                  
                  return (
                    <tr key={exp.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-medium text-slate-800">{exp.vendor?.name || 'Unknown Vendor'}</div>
                        <div className="text-xs text-slate-500">{exp.invoiceNumber || 'No Invoice #'}</div>
                      </td>
                      <td className="p-4 text-sm text-slate-600">{exp.category?.name || 'General'}</td>
                      <td className="p-4 text-sm text-slate-600">{new Date(exp.dueDate).toLocaleDateString()}</td>
                      <td className="p-4 text-sm font-medium text-slate-800 text-right">
                        ${exp.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 text-sm font-medium text-rose-600 text-right">
                        ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 text-center">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                          exp.status === 'PAID' ? "bg-emerald-100 text-emerald-700" :
                          exp.status === 'PARTIAL' ? "bg-amber-100 text-amber-700" :
                          "bg-rose-100 text-rose-700"
                        )}>
                          {exp.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {expenses.length === 0 && (
                  <tr><td colSpan={6} className="p-8 text-center text-slate-500">No institutional expenses found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODALS */}

      {/* Receive Student Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in">
          <div className="bg-white p-8 rounded-2xl w-[450px] shadow-2xl animate-in zoom-in-95">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Receive Student Payment</h2>
            <form onSubmit={handleProcessPayment} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Select Invoice</label>
                <select required value={paymentForm.invoiceId} onChange={e => setPaymentForm({...paymentForm, invoiceId: e.target.value})} className="w-full p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="">-- Select Pending Invoice --</option>
                  {invoices.filter(i => i.status !== 'PAID').map(i => (
                    <option key={i.id} value={i.id}>{i.invoiceNumber} - Bal: ${(i.totalAmount - (i.amountPaid||0))}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Amount</label>
                <input type="number" step="0.01" required value={paymentForm.amount} onChange={e => setPaymentForm({...paymentForm, amount: e.target.value})} className="w-full p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700">Process</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log Expense Modal */}
      {isLogExpenseOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in">
          <div className="bg-white p-8 rounded-2xl w-[450px] shadow-2xl animate-in zoom-in-95">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Log New Expense</h2>
            <form onSubmit={handleLogExpense} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Vendor</label>
                  <select required value={expenseForm.vendorId} onChange={e => setExpenseForm({...expenseForm, vendorId: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm">
                    <option value="">-- Select --</option>
                    {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                  <select required value={expenseForm.categoryId} onChange={e => setExpenseForm({...expenseForm, categoryId: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm">
                    <option value="">-- Select --</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Vendor Invoice #</label>
                <input type="text" value={expenseForm.invoiceNumber} onChange={e => setExpenseForm({...expenseForm, invoiceNumber: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Base Amount</label>
                  <input type="number" step="0.01" required value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Tax Amount</label>
                  <input type="number" step="0.01" value={expenseForm.taxAmount} onChange={e => setExpenseForm({...expenseForm, taxAmount: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Due Date</label>
                <input type="date" required value={expenseForm.dueDate} onChange={e => setExpenseForm({...expenseForm, dueDate: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsLogExpenseOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800">Save Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pay Vendor Modal with Voucher */}
      {isPayVendorOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in">
          <div className="bg-white p-8 rounded-2xl w-[450px] shadow-2xl animate-in zoom-in-95">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Pay Vendor / Voucher</h2>
            <form onSubmit={handlePayVendor} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Select Pending Expense</label>
                <select required value={vendorPaymentForm.expenseId} onChange={e => setVendorPaymentForm({...vendorPaymentForm, expenseId: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm">
                  <option value="">-- Select --</option>
                  {expenses.filter(e => e.status !== 'PAID').map(exp => {
                    const bal = exp.totalAmount - (exp.transactions?.reduce((s:number,t:any)=>s+t.amount,0)||0);
                    return <option key={exp.id} value={exp.id}>{exp.vendor?.name} - Bal: ${bal}</option>
                  })}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Payment Amount</label>
                <input type="number" step="0.01" required value={vendorPaymentForm.amount} onChange={e => setVendorPaymentForm({...vendorPaymentForm, amount: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Voucher Number</label>
                  <input type="text" placeholder="e.g. VCH-001" value={vendorPaymentForm.voucherNumber} onChange={e => setVendorPaymentForm({...vendorPaymentForm, voucherNumber: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Payment Method</label>
                  <select value={vendorPaymentForm.paymentMethod} onChange={e => setVendorPaymentForm({...vendorPaymentForm, paymentMethod: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm">
                    <option value="BANK_TRANSFER">Bank Transfer</option>
                    <option value="CHEQUE">Cheque</option>
                    <option value="CASH">Cash</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsPayVendorOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700">Process Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
