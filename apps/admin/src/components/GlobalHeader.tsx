"use client";

import { usePathname } from "next/navigation";
import { AuthButton } from "./AuthButton";

export function GlobalHeader() {
  const pathname = usePathname();

  // Hide the navigation bar completely on the login page
  if (pathname === "/login") {
    return null;
  }

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="CampusOS Logo" className="h-20 w-auto object-contain" />
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="/organizations" className="hover:text-blue-600 transition-colors">Organizations</a>
          <a href="/students" className="hover:text-blue-600 transition-colors">Students</a>
          <a href="/admissions" className="hover:text-blue-600 transition-colors">Admissions</a>
          <a href="/timetable" className="hover:text-blue-600 transition-colors">Timetable</a>
          <a href="/examinations" className="hover:text-blue-600 transition-colors">Examinations</a>
          <a href="/finance" className="hover:text-blue-600 transition-colors">Finance</a>
          <a href="/dashboard" className="hover:text-blue-600 transition-colors">Analytics</a>
          <AuthButton />
        </nav>
      </div>
    </header>
  );
}
