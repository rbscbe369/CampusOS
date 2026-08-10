"use client";

import { useEffect, useState } from "react";
import { LogOut, LogIn } from "lucide-react";

export function AuthButton() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("campusos_token");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("campusos_token");
    window.location.href = "/login";
  };

  if (!isAuthenticated) {
    return (
      <a href="/login" className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors">
        <LogIn className="w-4 h-4" />
        Sign In
      </a>
    );
  }

  return (
    <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-red-600 font-medium transition-colors">
      <LogOut className="w-4 h-4" />
      Sign Out
    </button>
  );
}
