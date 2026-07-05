'use client';

import React, { useState } from 'react';
import styles from './timetable.module.css';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const periods = [
  { id: 1, time: '08:00 - 09:00' },
  { id: 2, time: '09:00 - 10:00' },
  { id: 3, time: '10:00 - 11:00' },
  { id: 4, time: '11:00 - 12:00' },
];

export default function TimetableDashboard() {
  const [loading, setLoading] = useState(false);
  const [timetableData, setTimetableData] = useState<any>(null);

  const handleGenerate = () => {
    setLoading(true);
    setTimetableData(null);

    // Simulate API call to NestJS Timetable Solver (Domain 3)
    setTimeout(() => {
      // Mock generated response from our deterministic solver
      const mockResult = {
        1: {
          'Monday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Tuesday': { subject: 'Introduction to Computer Science', faculty: 'Alan Turing', room: 'Lecture Hall 101' },
          'Wednesday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Thursday': { subject: 'Introduction to Computer Science', faculty: 'Alan Turing', room: 'Lecture Hall 101' },
          'Friday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
        },
        2: {
          'Monday': { subject: 'Introduction to Computer Science', faculty: 'Alan Turing', room: 'Lecture Hall 101' },
          'Tuesday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Wednesday': { subject: 'Introduction to Computer Science', faculty: 'Alan Turing', room: 'Lecture Hall 101' },
          'Thursday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Friday': { subject: 'Introduction to Computer Science', faculty: 'Alan Turing', room: 'Lecture Hall 101' },
        },
        3: {}, // Empty period
        4: {
          'Monday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Tuesday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
          'Wednesday': { subject: 'Data Structures and Algorithms', faculty: 'Grace Hopper', room: 'Lecture Hall 101' },
        }
      };
      
      setTimetableData(mockResult);
      setLoading(false);
    }, 2500); // 2.5s simulated solver time
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Timetable Intelligence</h1>
          <p className={styles.subtitle}>Domain 3: AI-driven deterministic schedule generation</p>
        </div>
      </div>

      <div className={styles.controlsPanel}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Program</label>
          <select className={styles.select}>
            <option>B.Tech in Computer Science</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Batch</label>
          <select className={styles.select}>
            <option>Class of 2030</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Semester</label>
          <select className={styles.select}>
            <option>Fall 2026 (Sem 1)</option>
          </select>
        </div>
        
        <button 
          className={styles.generateBtn} 
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? (
            <><div className={styles.loader}></div> Computing constraints...</>
          ) : (
            '✨ Generate Timetable'
          )}
        </button>
      </div>

      <div className={styles.timetableCard}>
        <div className={styles.timetableHeader}>
          <div className={styles.timeCol}>Time</div>
          {days.map(day => (
            <div key={day} className={styles.dayCell}>{day}</div>
          ))}
        </div>

        {periods.map(period => (
          <div key={period.id} className={styles.timetableRow}>
            <div className={styles.timeCol}>{period.time}</div>
            
            {days.map(day => {
              const cellData = timetableData?.[period.id]?.[day];
              
              return (
                <div key={`${period.id}-${day}`} className={styles.slotCell}>
                  {cellData ? (
                    <div className={styles.subjectCard} style={{ animationDelay: `${(period.id * 0.1) + (days.indexOf(day) * 0.1)}s` }}>
                      <span className={styles.subjectName}>{cellData.subject}</span>
                      <span className={styles.facultyName}>👨‍🏫 {cellData.faculty}</span>
                      <span className={styles.roomName}>📍 {cellData.room}</span>
                    </div>
                  ) : (
                    <div className={styles.emptySlot}>
                      {timetableData ? 'Free' : '-'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
