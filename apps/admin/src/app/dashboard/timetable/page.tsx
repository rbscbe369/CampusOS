'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, Search, Filter, AlertTriangle, PlayCircle, Save, CalendarCheck } from 'lucide-react';

export default function TimetableDashboardPage() {
  const [activeTab, setActiveTab] = useState('editor');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = ['Block 1 (08:30)', 'Block 2 (09:10)', 'Block 3 (09:50)', 'Break (10:30)', 'Block 4 (11:00)', 'Block 5 (11:40)'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Enterprise Timetable Engine</h2>
          <p className="text-muted-foreground">Constraint-based scheduler and manual drag-and-drop editor.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">
            <AlertTriangle className="mr-2 h-4 w-4" /> 2 Conflicts
          </Button>
          <Button variant="secondary">
            <PlayCircle className="mr-2 h-4 w-4" /> Auto-Generate
          </Button>
          <Button>
            <Save className="mr-2 h-4 w-4" /> Publish v1.2
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-2 border-b pb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search faculty, room, subject..." className="pl-8" />
        </div>
        <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filters</Button>
        
        <div className="flex ml-auto space-x-1 border rounded-md p-1">
          <Button variant="ghost" size="sm" className="bg-muted">Institution View</Button>
          <Button variant="ghost" size="sm">Faculty View</Button>
          <Button variant="ghost" size="sm">Room View</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sidebar: Unassigned Blocks & Candidates */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="py-4">
              <CardTitle className="text-lg">Unassigned Classes</CardTitle>
              <CardDescription>Drag to assign to timetable.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { subj: 'Advanced Physics', code: 'PHY-401', fac: 'Dr. Sarah Connor', color: 'border-blue-500 bg-blue-50' },
                { subj: 'Organic Chemistry', code: 'CHE-302', fac: 'Prof. J. Smith', color: 'border-green-500 bg-green-50' },
                { subj: 'Linear Algebra', code: 'MAT-205', fac: 'Dr. A. Turing', color: 'border-purple-500 bg-purple-50' }
              ].map((item, idx) => (
                <div key={idx} className={`p-3 border-l-4 rounded shadow-sm ${item.color} cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow`}>
                  <p className="font-semibold text-sm">{item.subj}</p>
                  <p className="text-xs text-muted-foreground">{item.code} • {item.fac}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card className="border-red-200">
            <CardHeader className="py-4 bg-red-50 text-red-900 rounded-t-lg">
              <CardTitle className="text-md flex items-center"><AlertTriangle className="w-4 h-4 mr-2" /> Live Conflicts</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 text-sm space-y-3">
              <div className="flex flex-col">
                <span className="font-semibold text-red-800">Faculty Double Booking</span>
                <span className="text-xs text-red-600">Dr. Sarah Connor is scheduled in Room 101 and Room 204 at Monday Block 1.</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Grid: Interactive Timetable */}
        <div className="lg:col-span-3">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3 border-b border-r w-24">Time</th>
                    {days.map(day => (
                      <th key={day} className="px-4 py-3 border-b text-center min-w-[150px]">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {periods.map((period, pIdx) => (
                    <tr key={period} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 border-r font-medium text-xs whitespace-nowrap bg-muted/20">
                        {period}
                      </td>
                      {days.map((day, dIdx) => {
                        // Mock data for the grid
                        const isBreak = period.includes('Break');
                        const isAssigned = pIdx === 0 && dIdx === 0;
                        const isConflict = pIdx === 0 && dIdx === 1;

                        if (isBreak) {
                          return (
                            <td key={day} className="px-4 py-2 border-r bg-gray-50/50 text-center text-gray-400 font-medium italic">
                              Break Time
                            </td>
                          );
                        }

                        return (
                          <td key={day} className="p-2 border-r relative min-h-[80px]">
                            {isAssigned && (
                              <div className="h-full w-full p-2 rounded bg-blue-50 border border-blue-200 cursor-pointer hover:bg-blue-100">
                                <p className="font-semibold text-xs text-blue-900">Computer Science</p>
                                <p className="text-[10px] text-blue-700">Dr. S. Connor</p>
                                <p className="text-[10px] text-blue-700">Lab 1</p>
                              </div>
                            )}
                            {isConflict && (
                              <div className="h-full w-full p-2 rounded bg-red-50 border border-red-300 cursor-pointer animate-pulse">
                                <p className="font-semibold text-xs text-red-900">Advanced Physics</p>
                                <p className="text-[10px] text-red-700">Room Clash</p>
                              </div>
                            )}
                            {!isAssigned && !isConflict && (
                              <div className="h-full w-full min-h-[60px] rounded border border-dashed border-transparent hover:border-gray-300 transition-colors flex items-center justify-center text-transparent hover:text-gray-400">
                                + Drop
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
