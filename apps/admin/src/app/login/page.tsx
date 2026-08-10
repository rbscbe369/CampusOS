"use client";

import { useState } from "react";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // For local UI testing without the full backend Docker cluster running
      if (email === "superadmin@campusos.in" && password === "CampusAdmin2026!") {
         localStorage.setItem("campusos_token", "demo-token-123");
         window.location.href = "/dashboard"; // Redirect to the actual dashboard
         return;
      } else {
         throw new Error("Invalid credentials. Try superadmin@campusos.in / CampusAdmin2026!");
      }
    } catch (err: any) {
      setError(err.message || "Failed to login");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-200 w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src="/logo.png" alt="CampusOS Logo" className="h-32 w-auto object-contain" />
        </div>
        <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">Admin Gateway</h1>
        <p className="text-center text-slate-500 mb-8">Enter your credentials to access CampusOS.</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-5 w-5" />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm" 
                placeholder="admin@campusos.com" 
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm" 
                placeholder="••••••••" 
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors mt-2"
          >
            Authenticate <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
