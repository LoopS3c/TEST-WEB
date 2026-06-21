import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Logo & Pitch */}
          <div style={styles.col}>
            <div style={styles.logo}>
              <div style={styles.logoContainer}>
                <Image
                  src="/asg-logo.png"
                  alt="ASG Threat Intelligence Logo"
                  width={150}
                  height={32}
                  style={styles.logoImage}
                />
              </div>
            </div>
            <p style={styles.pitch}>
              ASG Threat Intelligence provides continuous threat emulation, penetration testing, compliance advisory, and vulnerability audits to bulletproof enterprise environments.
            </p>

          </div>

          {/* Quick Links */}
          <div style={styles.col}>
            <h3 style={styles.colHeading}>SERVICES</h3>
            <ul style={styles.linkList}>
              <li><Link href="/services" style={styles.link}>Vulnerability Scans</Link></li>
              <li><Link href="/contact" style={styles.link}>Penetration Testing</Link></li>
              <li><Link href="/services" style={styles.link}>SOC 2 / ISO Gap Audits</Link></li>
              <li><Link href="/services" style={styles.link}>Cloud Configuration Scans</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div style={styles.col}>
            <h3 style={styles.colHeading}>RESOURCES</h3>
            <ul style={styles.linkList}>
              <li><Link href="/blog" style={styles.link}>Security Blog Feed</Link></li>
              <li><Link href="/services" style={styles.link} className="glow-text-cyan">Consulting Services</Link></li>
              <li><Link href="/contact" style={styles.link}>Incident Scoping</Link></li>
              <li><a href="#" style={styles.link}>Privacy Policy</a></li>
            </ul>
          </div>


        </div>

        <div style={styles.divider} />

        <div style={styles.bottomBar}>
          <p style={styles.copy}>
            &copy; {new Date().getFullYear()} ASG Threat Intelligence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    background: 'rgba(5, 7, 15, 0.95)',
    borderTop: '1px solid var(--border-cyber)',
    padding: '4rem 0 2rem 0',
    width: '100%',
    position: 'relative',
    zIndex: 10,
    marginTop: 'auto', // Push to bottom of flex layouts
  },
  container: {
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '3rem',
    marginBottom: '3rem',
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  colPgp: {
    gridColumn: 'span 1',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    background: '#ffffff',
    padding: '4px 10px',
    borderRadius: '4px',
    height: '42px',
    alignSelf: 'flex-start',
  },
  logoImage: {
    height: '32px',
    width: 'auto',
    objectFit: 'contain' as const,
  },
  pitch: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.6',
  },
  statusBox: {
    background: 'rgba(12, 16, 32, 0.8)',
    border: '1px solid var(--border-cyber)',
    padding: '0.5rem 0.8rem',
    borderRadius: '4px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  terminalLabel: {
    fontSize: '0.65rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    fontWeight: 'bold',
  },
  terminalValue: {
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
  },
  colHeading: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: '#ffffff',
    textTransform: 'uppercase',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  link: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    transition: 'color 0.2s ease',
  },
  pgpBlock: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.65rem',
    background: 'rgba(12, 16, 32, 0.7)',
    border: '1px solid rgba(188, 52, 250, 0.2)',
    padding: '0.6rem',
    borderRadius: '4px',
    color: 'var(--secondary)',
    lineHeight: '1.3',
    overflowX: 'auto',
  },
  divider: {
    height: '1px',
    background: 'var(--border-cyber)',
    opacity: 0.5,
    marginBottom: '1.5rem',
  },
  bottomBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copy: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
  },
  metaInfo: {
    display: 'flex',
    gap: '0.8rem',
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
  },
};
