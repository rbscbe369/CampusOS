'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './layout.module.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Authenticate
    const token = localStorage.getItem('campusos_token');
    if (!token) {
      router.push('/login');
      return;
    }

    // Fetch user details
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setUser(data.data);
        } else {
          router.push('/login');
        }
      })
      .catch(() => router.push('/login'));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('campusos_token');
    router.push('/login');
  };

  if (!user) return <div style={{ background: '#0f172a', height: '100vh' }} />; // Loading screen

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h1 className={styles.logoText}>Campus<span className={styles.logoAccent}>OS</span></h1>
        </div>
        <nav className={styles.nav}>
          <Link href="/dashboard" className={`${styles.navLink} ${pathname === '/dashboard' ? styles.navLinkActive : ''}`}>
            Dashboard
          </Link>
          <div style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1px', marginTop: '16px', marginBottom: '8px', paddingLeft: '16px' }}>
            Domain 2: Master Data
          </div>
          <Link href="/dashboard/institution" className={`${styles.navLink} ${pathname === '/dashboard/institution' ? styles.navLinkActive : ''}`}>
            Institution Setup
          </Link>
          <Link href="/dashboard/campus" className={`${styles.navLink} ${pathname === '/dashboard/campus' ? styles.navLinkActive : ''}`}>
            Campuses
          </Link>
          <div style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1px', marginTop: '16px', marginBottom: '8px', paddingLeft: '16px' }}>
            Domain 3: Core Solvers
          </div>
          <Link href="/dashboard/timetable" className={`${styles.navLink} ${pathname === '/dashboard/timetable' ? styles.navLinkActive : ''}`}>
            Timetable Intelligence
          </Link>
          {/* We will add more links here as we build other domains */}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <h2 className={styles.pageTitle}>Campus Operating System</h2>
          <div className={styles.userInfo}>
            <span>{user.email}</span>
            <div className={styles.avatar}>{user.email.charAt(0).toUpperCase()}</div>
            <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
          </div>
        </header>

        {/* Page Content */}
        <div className={styles.pageContainer}>
          {children}
        </div>
      </main>
    </div>
  );
}
