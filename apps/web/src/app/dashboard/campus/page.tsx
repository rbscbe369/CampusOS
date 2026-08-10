'use client';

import React, { useEffect, useState } from 'react';
import styles from './campus.module.css';

interface Campus {
  id: string;
  name: string;
  code: string;
  address: string;
  status: string;
  institutionId: string;
}

export default function CampusSetup() {
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [institutionId, setInstitutionId] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    contactDetails: '',
    gpsCoordinates: ''
  });

  const fetchCampuses = async () => {
    try {
      const token = localStorage.getItem('campusos_token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campus`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setCampuses(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchInstitutionId = async () => {
    try {
      const token = localStorage.getItem('campusos_token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/institution`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setInstitutionId(data.data[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchInstitutionId();
    fetchCampuses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!institutionId) {
      alert('Please setup your Institution first.');
      return;
    }

    try {
      const token = localStorage.getItem('campusos_token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campus`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ ...formData, institutionId })
      });
      
      const data = await res.json();
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ name: '', code: '', address: '', contactDetails: '', gpsCoordinates: '' });
        fetchCampuses(); // Refresh table
      } else {
        alert(data.message || 'Error creating campus');
      }
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Campuses</h1>
          <p className={styles.subtitle}>Manage the physical campuses for your institution.</p>
        </div>
        <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
          + Add Campus
        </button>
      </div>

      <div className={styles.tableCard}>
        {loading ? (
          <div className={styles.emptyState}>Loading campuses...</div>
        ) : campuses.length === 0 ? (
          <div className={styles.emptyState}>No campuses found. Click "Add Campus" to create one.</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Campus Name</th>
                <th className={styles.th}>Code</th>
                <th className={styles.th}>Address</th>
                <th className={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {campuses.map(campus => (
                <tr key={campus.id} className={styles.tr}>
                  <td className={styles.td} style={{ fontWeight: 500, color: '#fff' }}>{campus.name}</td>
                  <td className={styles.td}>{campus.code}</td>
                  <td className={styles.td}>{campus.address || 'N/A'}</td>
                  <td className={styles.td}>
                    <span className={styles.statusActive}>{campus.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>Add New Campus</h2>
            <form onSubmit={handleSave}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Campus Name</label>
                <input name="name" value={formData.name} onChange={handleChange} className={styles.input} required placeholder="e.g. Main Campus" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Campus Code</label>
                <input name="code" value={formData.code} onChange={handleChange} className={styles.input} required placeholder="e.g. MAIN" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Address</label>
                <input name="address" value={formData.address} onChange={handleChange} className={styles.input} placeholder="Full address" />
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelButton} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className={styles.saveButton}>Create Campus</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
