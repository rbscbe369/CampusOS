'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, GraduationCap, BookOpen, DoorOpen, Search, UserPlus } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function AcademicMasterDataPage() {
  const [activeTab, setActiveTab] = useState('faculty');

  const tabs = [
    { id: 'faculty', name: 'Faculty Directory', icon: Users },
    { id: 'students', name: 'Student Directory', icon: GraduationCap },
    { id: 'subjects', name: 'Subject Catalog', icon: BookOpen },
    { id: 'resources', name: 'Resource Matrix', icon: DoorOpen },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Academic Data Engine</h2>
          <p className="text-muted-foreground">Manage the master data required for Timetable and Exam modules.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">Bulk Import</Button>
          <Button><UserPlus className="mr-2 h-4 w-4" /> Add Record</Button>
        </div>
      </div>

      <div className="flex space-x-1 border-b pb-4">
        {tabs.map(tab => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'ghost'}
            className="w-48 justify-start"
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon className="mr-2 h-4 w-4" />
            {tab.name}
          </Button>
        ))}
      </div>

      <div className="flex items-center space-x-2 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search..." className="pl-8" />
        </div>
      </div>

      {activeTab === 'faculty' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-base">Dr. Sarah Connor</CardTitle>
                  <CardDescription>EMP-100{i}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground mt-2">
                  <p>Department: Computer Science</p>
                  <p>Designation: Professor</p>
                  <p>Load: 18/24 hrs per week</p>
                </div>
                <Button variant="outline" className="w-full mt-4" size="sm">View Profile & Load</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle className="text-base">Room 40{i}</CardTitle>
                <CardDescription>Building A - Floor 4</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p>Type: Lecture Hall</p>
                  <p>Capacity: 60</p>
                  <div className="flex gap-2 mt-2">
                    <span className="inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800">Projector</span>
                    <span className="inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800">AC</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
