'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, FileText, CheckSquare, Grid, MapPin } from 'lucide-react';

export default function ExamDashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Examination Engine</h2>
          <p className="text-muted-foreground">Manage exams, hall allocations, seating grids, and invigilation.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline"><Grid className="mr-2 h-4 w-4" /> Auto-Allocate Halls</Button>
          <Button><FileText className="mr-2 h-4 w-4" /> Generate Hall Tickets</Button>
        </div>
      </div>

      <div className="flex space-x-1 border-b pb-4">
        <Button variant={activeTab === 'dashboard' ? 'default' : 'ghost'} onClick={() => setActiveTab('dashboard')}>
          Dashboard
        </Button>
        <Button variant={activeTab === 'seating' ? 'default' : 'ghost'} onClick={() => setActiveTab('seating')}>
          Seat Map Designer
        </Button>
        <Button variant={activeTab === 'invigilators' ? 'default' : 'ghost'} onClick={() => setActiveTab('invigilators')}>
          Invigilator Planner
        </Button>
      </div>

      {activeTab === 'dashboard' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fall 2026 Mid-Terms</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 Exams</div>
              <p className="text-xs text-muted-foreground">Starts in 4 days</p>
              <div className="mt-4 flex gap-2">
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                  Halls Allocated
                </span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hall Tickets</CardTitle>
              <CheckSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,203 / 5,000</div>
              <p className="text-xs text-muted-foreground">Generated (84%)</p>
              <Button variant="link" className="px-0 h-auto mt-2">View Pending</Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'seating' && (
        <Card className="border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle>Room 401 - Advanced Physics (Morning Session)</CardTitle>
            <CardDescription>Capacity: 30 | Allocated: 28 | Grid: 6x5</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 p-8 rounded-lg flex flex-col items-center justify-center overflow-x-auto">
              <div className="w-full max-w-2xl bg-gray-300 text-center py-2 mb-8 font-semibold text-gray-700 tracking-widest rounded">
                EXAMINER DESK / BOARD
              </div>
              <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className={`p-4 border rounded text-center text-xs font-mono
                    ${i === 12 || i === 24 ? 'bg-red-50 border-red-300 text-red-700 opacity-50 cursor-not-allowed' : 'bg-white border-gray-300 hover:border-primary cursor-pointer shadow-sm'}
                  `}>
                    {i === 12 || i === 24 ? 'EMPTY' : `S-${1000 + i}`}
                    {i !== 12 && i !== 24 && <p className="text-[10px] text-muted-foreground mt-1">CS-SecA</p>}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
