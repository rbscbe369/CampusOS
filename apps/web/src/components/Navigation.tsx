"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Wallet, Sparkles, Fingerprint } from "lucide-react";

export function Navigation({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide navigation on login page
  if (pathname === "/login") {
    return <main className="flex-1 overflow-y-auto">{children}</main>;
  }

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="w-20 lg:w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-center lg:justify-start">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white">C</div>
          <span className="font-bold text-xl ml-3 hidden lg:block tracking-tight">CampusOS</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-blue-600 font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="hidden lg:block">Dashboard</span>
          </Link>
          <Link href="/finance" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-blue-600 font-medium transition-colors">
            <Wallet className="w-5 h-5" />
            <span className="hidden lg:block">Finance & Fees</span>
          </Link>
          <Link href="/ai-tutor" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-blue-600 font-medium transition-colors">
            <Sparkles className="w-5 h-5" />
            <span className="hidden lg:block">AI Tutor</span>
          </Link>
          <Link href="/credentials" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-blue-600 font-medium transition-colors">
            <Fingerprint className="w-5 h-5" />
            <span className="hidden lg:block">India Stack</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-100">
           <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
             <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">AP</div>
             <div className="hidden lg:block">
               <div className="text-sm font-bold text-slate-900">Aarav Patel</div>
               <div className="text-xs text-slate-500">CS23-001</div>
             </div>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50 pb-safe">
          <Link href="/dashboard" className="flex flex-col items-center p-2 text-slate-500 hover:text-blue-600">
            <LayoutDashboard className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Dashboard</span>
          </Link>
          <Link href="/finance" className="flex flex-col items-center p-2 text-slate-500 hover:text-blue-600">
            <Wallet className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Finance</span>
          </Link>
          <Link href="/ai-tutor" className="flex flex-col items-center p-2 text-slate-500 hover:text-blue-600">
            <Sparkles className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">AI Tutor</span>
          </Link>
          <Link href="/credentials" className="flex flex-col items-center p-2 text-slate-500 hover:text-blue-600">
            <Fingerprint className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Wallet</span>
          </Link>
      </nav>
    </>
  );
}
