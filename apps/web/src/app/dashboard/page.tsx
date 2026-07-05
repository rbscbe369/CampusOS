import React from 'react';

export default function DashboardOverview() {
  return (
    <div>
      <h1 style={{ fontSize: '28px', fontWeight: 600, marginBottom: '8px' }}>Welcome to CampusOS v1.0</h1>
      <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
        The Intelligent Campus Operating System. Please configure your Master Data.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
          <h3 style={{ margin: 0, color: '#818cf8', fontSize: '16px' }}>Institution Status</h3>
          <p style={{ fontSize: '24px', fontWeight: 700, margin: '8px 0 0 0' }}>1 Setup Complete</p>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
          <h3 style={{ margin: 0, color: '#34d399', fontSize: '16px' }}>Total Campuses</h3>
          <p style={{ fontSize: '24px', fontWeight: 700, margin: '8px 0 0 0' }}>0 Active</p>
        </div>
      </div>
    </div>
  );
}
