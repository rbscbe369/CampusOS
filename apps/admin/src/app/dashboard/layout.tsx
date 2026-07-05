import Link from 'next/link';
import { LayoutDashboard, Users, Shield, Building2, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50/50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex-shrink-0 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold mr-3">
            CO
          </div>
          <span className="font-bold text-lg tracking-tight">CampusOS</span>
        </div>
        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 mt-4 px-2">
            Core Modules
          </div>
          <Link href="/dashboard" className="flex items-center px-2 py-2 text-sm font-medium rounded-md bg-secondary text-secondary-foreground">
            <LayoutDashboard className="h-4 w-4 mr-3" />
            Dashboard
          </Link>
          <Link href="/dashboard/institutions" className="flex items-center px-2 py-2 text-sm font-medium text-muted-foreground rounded-md hover:bg-muted hover:text-foreground">
            <Building2 className="h-4 w-4 mr-3" />
            Institutions
          </Link>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 mt-6 px-2">
            Identity & Access
          </div>
          <Link href="/dashboard/users" className="flex items-center px-2 py-2 text-sm font-medium text-muted-foreground rounded-md hover:bg-muted hover:text-foreground">
            <Users className="h-4 w-4 mr-3" />
            Users
          </Link>
          <Link href="/dashboard/roles" className="flex items-center px-2 py-2 text-sm font-medium text-muted-foreground rounded-md hover:bg-muted hover:text-foreground">
            <Shield className="h-4 w-4 mr-3" />
            Roles & Permissions
          </Link>
        </div>
        <div className="p-4 border-t">
          <Link href="/dashboard/settings" className="flex items-center px-2 py-2 text-sm font-medium text-muted-foreground rounded-md hover:bg-muted hover:text-foreground mb-1">
            <Settings className="h-4 w-4 mr-3" />
            System Settings
          </Link>
          <Link href="/login" className="flex items-center px-2 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 mb-1">
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 flex-shrink-0">
          <h1 className="text-lg font-medium">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              New Institution
            </Button>
            <div className="flex items-center space-x-2 border-l pl-4 ml-2 cursor-pointer">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                SA
              </div>
              <div className="text-sm hidden sm:block">
                <p className="font-medium leading-none">Super Admin</p>
                <p className="text-xs text-muted-foreground">Global Access</p>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
            </div>
          </div>
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
