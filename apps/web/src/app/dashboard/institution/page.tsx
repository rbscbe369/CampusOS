'use client';

import React, { useEffect, useState } from 'react';
import styles from './institution.module.css';

export default function InstitutionSetup() {
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    code: '',
    institutionType: 'UNIVERSITY',
    registrationNo: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{type: 'success' | 'error', message: string} | null>(null);

  // Fetch existing institution on load
  useEffect(() => {
    const token = localStorage.getItem('campusos_token');
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/institution`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data.length > 0) {
          // In a single-tenant setup, we just grab the first one
          const inst = data.data[0];
          setFormData({
            name: inst.name || '',
            shortName: inst.shortName || '',
            code: inst.code || '',
            institutionType: inst.institutionType || 'UNIVERSITY',
            registrationNo: inst.registrationNo || '',
          });
        }
      })
      .catch(console.error);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const token = localStorage.getItem('campusos_token');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/institution`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Failed to save institution');
      
      setStatus({ type: 'success', message: 'Institution details updated successfully.' });
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Institution Setup</h1>
          <p className={styles.subtitle}>Configure the root identity and master data for your organization.</p>
        </div>
      </div>

      <div className={styles.card}>
        {status && (
          <div className={`${styles.statusMessage} ${styles[status.type]}`}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Institution Name</label>
              <input 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                className={styles.input} 
                placeholder="e.g. Stanford University"
                required 
              />
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Short Name</label>
              <input 
                name="shortName" 
                value={formData.shortName} 
                onChange={handleChange} 
                className={styles.input} 
                placeholder="e.g. SU"
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Institution Code</label>
              <input 
                name="code" 
                value={formData.code} 
                onChange={handleChange} 
                className={styles.input} 
                placeholder="e.g. SYS-001"
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Institution Type</label>
              <select 
                name="institutionType" 
                value={formData.institutionType} 
                onChange={handleChange} 
                className={styles.input}
              >
                <option value="UNIVERSITY">University</option>
                <option value="COLLEGE">College</option>
                <option value="SCHOOL">School</option>
                <option value="INSTITUTE">Institute</option>
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Registration Number / Tax ID</label>
              <input 
                name="registrationNo" 
                value={formData.registrationNo} 
                onChange={handleChange} 
                className={styles.input} 
                placeholder="e.g. REG-123456"
              />
            </div>
          </div>
          
          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Saving...' : 'Save Configuration'}
          </button>
        </form>
      </div>
    </div>
  );
}
