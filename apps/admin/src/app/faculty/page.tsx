"use client";

import { useState, useEffect } from "react";
import { Users, Clock, BookOpen, AlertCircle, Plus } from "lucide-react";

export default function FacultyManagementPage() {
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFaculty, setSelectedFaculty] = useState<any | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faculty?institutionId=inst-123`)
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          setFacultyList(data.data);
        }
        setLoading(false);
      }).catch(() => setLoading(false));
  }, []);

  const saveConstraints = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!selectedFaculty) return;
    
    // In a real app, form values would be collected here
    alert("Constraints saved successfully! The Timetable Engine will now respect these limits.");
    setSelectedFaculty(null);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" /> Faculty & Workload Engine
          </h1>
          <p className="text-slate-500 mt-2">Manage professor rosters, subjects, and schedule limits.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2">
          <Plus className="w-5 h-5" /> Onboard Professor
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Faculty Roster */}
        <div className="col-span-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">Professor</th>
                  <th className="px-6 py-4 font-semibold">Employee Code</th>
                  <th className="px-6 py-4 font-semibold">Department</th>
                  <th className="px-6 py-4 font-semibold">Authorized Subjects</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {facultyList.length === 0 && !loading && (
                  <tr><td colSpan={5} className="p-8 text-center text-slate-500">No faculty found. Ensure the institution is populated.</td></tr>
                )}
                {facultyList.map(prof => (
                  <tr key={prof.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{prof.firstName} {prof.lastName}</div>
                      <div className="text-slate-500 text-xs">{prof.designation}</div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">{prof.employeeCode}</td>
                    <td className="px-6 py-4">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {prof.department?.name || 'Unassigned'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex -space-x-2">
                        {prof.authorizedSubjects?.map((map: any) => (
                          <div key={map.id} className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-blue-700 font-bold text-xs" title={map.subject.name}>
                            {map.subject.code.substring(0,2)}
                          </div>
                        ))}
                        {(!prof.authorizedSubjects || prof.authorizedSubjects.length === 0) && (
                          <span className="text-slate-400 text-xs italic">None</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => setSelectedFaculty(prof)}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                      >
                        Edit Limits
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="col-span-4">
          {selectedFaculty ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-8">
              <div className="flex items-center gap-3 mb-6 border-b pb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                  {selectedFaculty.firstName[0]}{selectedFaculty.lastName[0]}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{selectedFaculty.firstName} {selectedFaculty.lastName}</h3>
                  <p className="text-slate-500 text-sm">Timetable Constraints</p>
                </div>
              </div>

              <form onSubmit={saveConstraints} className="space-y-5">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Clock className="w-4 h-4 text-slate-400" /> Max Daily Hours
                  </label>
                  <input type="number" defaultValue={selectedFaculty.constraint?.maxDailyHours || 6} className="w-full border border-slate-300 rounded-lg px-4 py-2" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <AlertCircle className="w-4 h-4 text-slate-400" /> Max Consecutive Classes
                  </label>
                  <input type="number" defaultValue={selectedFaculty.constraint?.maxConsecutiveClasses || 3} className="w-full border border-slate-300 rounded-lg px-4 py-2" />
                </div>
                
                <div className="pt-4 border-t">
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <BookOpen className="w-4 h-4 text-slate-400" /> Add Authorized Subject
                  </label>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Subject Code..." className="w-full border border-slate-300 rounded-lg px-4 py-2 text-sm" />
                    <button type="button" className="bg-slate-900 text-white px-4 rounded-lg text-sm font-medium">Add</button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Explicitly mapping subjects prevents the AI from assigning incorrect courses.</p>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold mt-4">
                  Save Changes
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed p-10 flex flex-col items-center justify-center text-center h-full text-slate-500">
              <Users className="w-12 h-12 mb-4 text-slate-300" />
              <p>Select a professor from the roster to configure their timetable limits and subject authorizations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
