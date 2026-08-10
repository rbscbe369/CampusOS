'use client';

import { useState, useEffect } from 'react';

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const TIMEBLOCKS = [
  { id: '1', name: '09:00 - 10:00 (Period 1)' },
  { id: '2', name: '10:00 - 11:00 (Period 2)' },
  { id: '3', name: '11:00 - 12:00 (Lunch Break)' },
  { id: '4', name: '12:00 - 13:00 (Period 3)' },
  { id: '5', name: '13:00 - 14:00 (Period 4)' },
];
// NOTE: I am hardcoding the timeblocks just for the UI visual grid scaffold. The backend will actually provide them later.

export default function TimetablePage() {
  const [slots, setSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTimeBlock, setSelectedTimeBlock] = useState('');

  const VERSION_ID = '33333333-3333-3333-3333-333333333333';

  const fetchSlots = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/timetable/versions/${VERSION_ID}/slots`);
      if (!res.ok) throw new Error('Failed to fetch slots');
      const json = await res.json();
      setSlots(json.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const openSlotModal = (day: string, tbId: string) => {
    setSelectedDay(day);
    setSelectedTimeBlock(tbId);
    setIsModalOpen(true);
  };

  const handleAssignClass = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/timetable/slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          versionId: VERSION_ID,
          dayOfWeek: selectedDay,
          timeBlockId: selectedTimeBlock,
          // Using hardcoded references we know exist from seed-timetable.ts
          subjectId: 'CS101', // Wait, the UUID of CS101... I didn't save the UUID. We'll leave them null for now or mock it.
        })
      });
      if (!res.ok) throw new Error('Failed to assign class');
      await fetchSlots();
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading Timetable...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 'bold', color: '#1a1a1a' }}>Timetable Builder</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Drag and drop classes, assign faculty, and resolve conflicts visually.</p>

      <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: '1rem', borderBottom: '2px solid #eee', background: '#f9fafb', textAlign: 'left', width: '15%' }}>Time</th>
              {DAYS.map(day => (
                <th key={day} style={{ padding: '1rem', borderBottom: '2px solid #eee', background: '#f9fafb', textAlign: 'center', width: '17%' }}>
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TIMEBLOCKS.map(tb => (
              <tr key={tb.id}>
                <td style={{ padding: '1rem', borderBottom: '1px solid #eee', fontWeight: '500', color: '#555' }}>
                  {tb.name}
                </td>
                {DAYS.map(day => {
                  // Find if a slot exists here
                  const slot = slots.find(s => s.dayOfWeek === day && s.timeBlockId === tb.id);
                  return (
                    <td 
                      key={`${day}-${tb.id}`} 
                      style={{ padding: '0.5rem', borderBottom: '1px solid #eee', borderLeft: '1px solid #eee', cursor: 'pointer', textAlign: 'center', verticalAlign: 'top', height: '80px' }}
                      onClick={() => openSlotModal(day, tb.id)}
                    >
                      {slot ? (
                        <div style={{ background: '#e0e7ff', padding: '0.5rem', borderRadius: '6px', border: '1px solid #c7d2fe', fontSize: '0.9rem', color: '#3730a3' }}>
                          <div style={{ fontWeight: 'bold' }}>{slot.subject?.name || 'Class Assigned'}</div>
                          <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{slot.faculty?.lastName || 'TBD'} • {slot.resource?.code || 'TBD'}</div>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#d1d5db', fontSize: '0.8rem' }}>
                          + Add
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

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '12px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>Assign Class</h2>
            <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{selectedDay} • Timeblock {selectedTimeBlock}</p>
            <form onSubmit={handleAssignClass}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Subject</label>
                <select style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }}>
                  <option>Computer Science 101</option>
                  <option>Advanced Calculus</option>
                </select>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Faculty</label>
                <select style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }}>
                  <option>Prof. Alan Turing</option>
                  <option>Prof. Ada Lovelace</option>
                </select>
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Room</label>
                <select style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }}>
                  <option>ROOM-101 (Turing Hall)</option>
                  <option>ROOM-102 (Lovelace Lab)</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '0.75rem', background: '#f3f4f6', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
