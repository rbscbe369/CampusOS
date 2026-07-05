'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings2, Calendar, Clock, GitMerge, FileCode2 } from 'lucide-react';

export default function SystemSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', name: 'General Settings', icon: Settings2 },
    { id: 'calendar', name: 'Academic Calendar', icon: Calendar },
    { id: 'shifts', name: 'Shifts & Time Blocks', icon: Clock },
    { id: 'rules', name: 'Rule Engine', icon: GitMerge },
    { id: 'patterns', name: 'Working Patterns', icon: FileCode2 },
  ];

  return (
    <div className="flex h-[calc(100vh-8rem)]">
      {/* Sidebar Navigation */}
      <div className="w-64 border-r pr-4 space-y-1">
        <div>
          <h2 className="text-xl font-bold tracking-tight mb-4">Configuration</h2>
        </div>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-muted-foreground'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 pl-6 overflow-y-auto">
        {activeTab === 'general' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium">General Settings</h3>
              <p className="text-sm text-muted-foreground">Manage global application settings and defaults.</p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Global Branding</CardTitle>
                <CardDescription>Configure default themes and colors.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Primary Color</p>
                    <p className="text-sm text-muted-foreground">The main accent color for the platform.</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded bg-blue-600 border" />
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Academic Calendar Engine</h3>
                <p className="text-sm text-muted-foreground">Define and manage academic years, semesters, and events.</p>
              </div>
              <Button>New Calendar Event</Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground bg-muted/20">
                  <Calendar className="h-12 w-12 mb-4 opacity-20" />
                  <p>Interactive Calendar Grid View Placeholder</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'shifts' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Shift & Time Block Designer</h3>
                <p className="text-sm text-muted-foreground">Visually design daily schedules and periods.</p>
              </div>
              <Button>Create Shift</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Morning Shift (08:30 - 15:30)</CardTitle>
                  <CardDescription>Primary school shift.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['08:30 - Assembly', '09:10 - Block 1', '09:50 - Block 2', '10:30 - Break'].map((b, i) => (
                      <div key={i} className="px-3 py-2 bg-muted rounded-md text-sm font-medium border">
                        {b}
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full mt-2 border border-dashed">
                      + Add Time Block
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Visual Rule Builder</h3>
                <p className="text-sm text-muted-foreground">Configure business logic without coding.</p>
              </div>
              <Button>New Rule</Button>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Faculty Workload Rule</CardTitle>
                <CardDescription>Priority: High | Status: Active</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-red-50 text-red-900 rounded-md border border-red-200">
                  <span className="font-bold">IF</span> Faculty.weeklyHours {'>'} 24 <br/>
                  <span className="font-bold">THEN</span> Action: REJECT_TIMETABLE
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
