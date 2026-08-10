'use client';

import { useState, useEffect } from 'react';

export default function ExaminationsPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSession, setNewSession] = useState({ date: '', sessionType: 'MORNING', startTime: '09:00', endTime: '12:00' });

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/examination`);
      const json = await res.json();
      setExams(json.data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchSessions = async (versionId: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/examination/versions/${versionId}/sessions`);
      const json = await res.json();
      setSessions(json.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectExam = (versionId: string) => {
    setSelectedVersion(versionId);
    fetchSessions(versionId);
  };

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVersion) return;
    
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/examination/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newSession, versionId: selectedVersion })
      });
      setIsModalOpen(false);
      fetchSessions(selectedVersion);
    } catch (err) {
      alert('Failed to create session');
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading Exams...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a1a1a', margin: 0 }}>Examination Management</h1>
          <p style={{ color: '#666', marginTop: '0.5rem' }}>Schedule and manage upcoming examinations, sessions, and papers.</p>
        </div>
        <button 
          onClick={() => {
            const newExam = {
              id: `exam-${Date.now()}`,
              name: "End Semester Exams 2026",
              code: "ESE-26",
              examType: "REGULAR",
              status: "DRAFT",
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 864000000).toISOString(),
              versions: [{ id: `version-${Date.now()}` }]
            };
            setExams([newExam, ...exams]);
          }}
          style={{ background: '#4f46e5', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '8px', border: 'none', fontWeight: '500', cursor: 'pointer' }}
        >
          + New Examination
        </button>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        {/* Left Column: List of Exams */}
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Upcoming Exams</h2>
          {exams.map(exam => {
            const version = exam.versions?.[0]; // Get active version
            return (
              <div 
                key={exam.id} 
                onClick={() => version && handleSelectExam(version.id)}
                style={{ 
                  background: '#fff', 
                  padding: '1.5rem', 
                  borderRadius: '12px', 
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', 
                  cursor: 'pointer',
                  border: selectedVersion === version?.id ? '2px solid #4f46e5' : '2px solid transparent'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{exam.name}</h3>
                    <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{exam.code} • {exam.examType}</p>
                  </div>
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '600' }}>
                    {exam.status}
                  </span>
                </div>
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f3f4f6', fontSize: '0.85rem', color: '#6b7280' }}>
                  📅 {new Date(exam.startDate).toLocaleDateString()} - {new Date(exam.endDate).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Sessions */}
        <div style={{ flex: '2', background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          {selectedVersion ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>Examination Sessions</h2>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  style={{ background: '#f3f4f6', color: '#374151', padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid #d1d5db', cursor: 'pointer', fontWeight: '500' }}
                >
                  + Add Session
                </button>
              </div>

              {sessions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: '#9ca3af' }}>No sessions scheduled yet.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {sessions.map(session => (
                    <div key={session.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                          <strong style={{ fontSize: '1.1rem', color: '#111827' }}>
                            {new Date(session.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                          </strong>
                          <div style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                            {session.sessionType} ({session.startTime} - {session.endTime})
                          </div>
                        </div>
                      </div>
                      
                      {session.papers && session.papers.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                          <thead>
                            <tr>
                              <th style={{ textAlign: 'left', padding: '0.5rem', background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>Subject</th>
                              <th style={{ textAlign: 'left', padding: '0.5rem', background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>Code</th>
                              <th style={{ textAlign: 'right', padding: '0.5rem', background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>Marks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {session.papers.map((paper: any) => (
                              <tr key={paper.id}>
                                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}>{paper.subject.name}</td>
                                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', color: '#6b7280' }}>{paper.subject.code}</td>
                                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>{paper.maximumMarks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div style={{ background: '#fffbeb', color: '#b45309', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem' }}>
                          No papers assigned to this session.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>
              Select an examination from the left to view its sessions.
            </div>
          )}
        </div>
      </div>

      {/* Create Session Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '12px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>Schedule New Session</h2>
            <form onSubmit={handleCreateSession}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Date</label>
                <input 
                  type="date" 
                  required 
                  value={newSession.date} 
                  onChange={e => setNewSession({...newSession, date: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} 
                />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Session Type</label>
                <select 
                  value={newSession.sessionType} 
                  onChange={e => setNewSession({...newSession, sessionType: e.target.value})}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }}
                >
                  <option value="MORNING">Morning (09:00 - 12:00)</option>
                  <option value="AFTERNOON">Afternoon (13:00 - 16:00)</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '0.75rem', background: '#f3f4f6', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
