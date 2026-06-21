'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark' | null;
    if (currentTheme) {
      setTimeout(() => {
        setTheme(currentTheme);
      }, 0);
    } else {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
      const initialTheme = savedTheme || 'light';
      setTimeout(() => {
        setTheme(initialTheme);
        document.documentElement.setAttribute('data-theme', initialTheme);
      }, 0);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Brand / Logo */}
        <Link href="/" style={styles.logo}>
          <div style={styles.logoContainer}>
            <Image
              src="/asg-logo.png"
              alt="ASG Threat Intelligence Logo"
              width={150}
              height={32}
              style={styles.logoImage}
            />
          </div>
        </Link>

        {/* Mobile menu toggle */}
        <button style={styles.mobileToggle} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation Links */}
        <nav style={{
          ...styles.nav,
          ...(mobileMenuOpen ? styles.navOpen : {})
        }}>
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              ...styles.navLink,
              ...(isActive('/') ? styles.navLinkActive : {})
            }}
          >
            Home
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              ...styles.navLink,
              ...(isActive('/services') ? styles.navLinkActive : {})
            }}
          >
            Services
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              ...styles.navLink,
              ...(isActive('/blog') ? styles.navLinkActive : {})
            }}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              ...styles.navLink,
              ...(isActive('/contact') ? styles.navLinkActive : {})
            }}
          >
            Contact
          </Link>
          <button
            onClick={toggleTheme}
            style={styles.themeToggleBtn}
            aria-label="Toggle Theme Mode"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'var(--header-bg)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-cyber)',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    textDecoration: 'none',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    background: '#ffffff',
    padding: '4px 10px',
    borderRadius: '4px',
    height: '42px',
    boxShadow: '0 0 10px rgba(0, 255, 204, 0.1)',
  },
  logoImage: {
    height: '32px',
    width: 'auto',
    objectFit: 'contain' as const,
  },
  statusBanner: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    border: '1px solid rgba(0, 255, 204, 0.2)',
    padding: '0.35rem 0.75rem',
    borderRadius: '20px',
    background: 'rgba(0, 255, 204, 0.03)',
    display: 'flex',
    alignItems: 'center',
    marginLeft: '2rem',
    marginRight: 'auto', // Push nav items to the right
  },
  mobileToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  navLink: {
    color: 'var(--text-secondary)',
    fontWeight: 500,
    fontSize: '0.95rem',
    transition: 'color 0.2s ease',
    cursor: 'pointer',
    position: 'relative',
    padding: '0.25rem 0',
  },
  navLinkActive: {
    color: 'var(--primary)',
  },
  authContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  signOutBtn: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: 'var(--danger)',
    padding: '0.4rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: 600,
    transition: 'all 0.2s ease',
  },
  themeToggleBtn: {
    background: 'none',
    border: '1px solid var(--border-cyber)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginLeft: '0.5rem',
  },
  // Responsive rules overridden in media query styling in standard Next.js, but since this is CSS-in-JS combined with inline styles, we handle mobile toggle dynamically or via standard CSS stylesheets.
  // We'll add media query styles inside globals.css to toggle styles for mobile view cleanly!
};

// Add a quick stylesheet helper to globals.css afterwards for .mobile-toggle and responsiveness
