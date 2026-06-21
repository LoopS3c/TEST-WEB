import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroGlow} />
        <div style={styles.heroContent}>
          <div style={styles.terminalTag}>
            <span style={styles.pulsingRedDot} /> OFFENSIVE RESILIENCE ENGAGED
          </div>
          <h1 style={styles.heroTitle}>
            Protecting Enterprises Against <br />
            <span className="gradient-text-cyan-purple" style={{ fontWeight: 800 }}>
              Sophisticated Cyber Threats
            </span>
          </h1>
          <p style={styles.heroSubtitle}>
            ASG Threat Intelligence delivers high-assurance offensive security operations, penetration testing, compliance architecture, and elite incident management to secure your code, cloud, and core networks.
          </p>
          <div style={styles.heroActions}>
            <Link href="/contact" className="cyber-btn" style={{ minWidth: '220px' }}>
              Talk to an Analyst
            </Link>
          </div>
        </div>
      </section>


      {/* Services Grid */}
      <section style={styles.servicesSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Elite Security Offerings</h2>
            <div style={styles.sectionDivider} />
            <p style={styles.sectionSubtitle}>
              Continuous threat simulation and risk management frameworks designed to bulletproof your infrastructure.
            </p>
          </div>

          <div style={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className="cyber-card" style={styles.serviceCard}>
                <div style={styles.serviceIconContainer}>
                  {service.icon}
                </div>
                <h3 style={styles.serviceTitle}>{service.title}</h3>
                <p style={styles.serviceText}>{service.description}</p>
                <div style={styles.serviceList}>
                  {service.items.map((item, itemIdx) => (
                    <div key={itemIdx} style={styles.serviceListItem}>
                      <span className="cyber-pulse-node" style={{ width: '6px', height: '6px' }} />
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance / Certification Trust Banner */}
      <section style={styles.trustSection}>
        <div style={styles.container}>
          <p style={styles.trustTitle}>SUPPORTING STANDARD AUDITING COMPLIANCE CERTIFICATIONS</p>
          <div style={styles.trustGrid}>
            <div style={styles.trustBadge}>SOC 2 COMPLIANT</div>
            <div style={styles.trustBadge}>ISO 27001 AUDITING</div>
            <div style={styles.trustBadge}>PCI-DSS COMPLIANCE</div>
            <div style={styles.trustBadge}>HIPAA HARDENING</div>
            <div style={styles.trustBadge}>NIST ALIGNED</div>
          </div>
        </div>
      </section>

    </div>
  );
}

const services = [
  {
    title: 'Web Application Penetration Testing',
    description: 'Simulating browser exploits, session hijacking, parameter manipulation, and logic flaws in web portals.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    items: ['OWASP Top 10 Auditing', 'Session Security Verification', 'Cross-Site Scripting (XSS) Defenses']
  },
  {
    title: 'API & Microservices Security Assessment',
    description: 'Auditing REST, GraphQL, and gRPC endpoints for authentication bypasses, IDORs, and injection vulnerabilities.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
      </svg>
    ),
    items: ['BOLA / IDOR Verification', 'Rate Limiting Assurances', 'gRPC & GraphQL Schema Scans']
  },
  {
    title: 'Mobile Application Penetration Testing (iOS & Android)',
    description: 'Reverse engineering and auditing iOS/Android packages for memory leaks, binary safety, and storage defects.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
      </svg>
    ),
    items: ['Binary Decompilation Analysis', 'Keychain / Keystore Security', 'Local Data Exfiltration Tests']
  },
  {
    title: 'Internal & External Infrastructure Penetration Testing',
    description: 'Assessing public-facing perimeter routers and internal Active Directory segments for horizontal pivot risks.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <rect width="6" height="6" x="9" y="1" rx="1" />
        <rect width="6" height="6" x="1" y="17" rx="1" />
        <rect width="6" height="6" x="17" y="17" rx="1" />
        <path d="M12 7v10M5 17h14" />
      </svg>
    ),
    items: ['AD Privilege Escalation Probes', 'Internal Pivot Emulations', 'External Port Exposure Maps']
  },
  {
    title: 'Red Team Operations & Adversary Emulation',
    description: 'Multi-layered adversarial emulation targeting employee defenses, physical facilities, and warning networks.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </svg>
    ),
    items: ['Spear-Phishing Operations', 'Physical Breach Scenarios', 'Security Operations Response Testing']
  },
  {
    title: 'Cloud Security Posture Management & Architecture Audit',
    description: 'Analyzing AWS, GCP, and Azure permissions, container configurations, and Infrastructure-as-Code scripts.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <path d="M17.5 19A5.5 5.5 0 0 0 18 8.02a7.5 7.5 0 0 0-14.53-.01A5.5 5.5 0 0 0 4 19h13.5Z" />
      </svg>
    ),
    items: ['IAM Access Reviews', 'Kubernetes Architecture Scans', 'Terraform Configuration Auditing']
  },
  {
    title: 'OSINT & Threat Exposure Assessment',
    description: 'Mapping corporate data leaks, exposed domain metadata, credentials databases, and targeted user profiles.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    items: ['Public Exposure Scanning', 'Leaked Credentials Lookup', 'Social Engineering Maps']
  },
  {
    title: 'IoT & Embedded Device Penetration Testing',
    description: 'Auditing embedded smart devices, BLE/RF transmissions, and physical UART hardware connections.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="6" y="14" width="12" height="8" rx="2" />
        <path d="M12 10v4" />
      </svg>
    ),
    items: ['Firmware Insecure Key Lookups', 'Zigbee & BLE Protocol Analysis', 'Hardware BUS Sniffing Scans']
  },
  {
    title: 'Secure Code Review (SAST & DAST)',
    description: 'Reviewing application source code repositories for cryptographic weaknesses, hardcoded secrets, and logic bugs.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </svg>
    ),
    items: ['Manual Security Code Review', 'Secret Key Ingestion Audits', 'SAST Verification Pipelines']
  }
];

const styles: Record<string, React.CSSProperties> = {
  page: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  heroSection: {
    padding: '7rem 2rem 5rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    width: '40vw',
    height: '20vw',
    background: 'radial-gradient(circle, rgba(0, 255, 204, 0.08) 0%, transparent 60%)',
    transform: 'translate(-50%, -50%)',
    zIndex: -1,
  },
  heroContent: {
    maxWidth: '850px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
  },
  terminalTag: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    border: '1px solid rgba(0, 255, 204, 0.25)',
    padding: '0.4rem 0.8rem',
    borderRadius: '4px',
    background: 'rgba(0, 255, 204, 0.04)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    letterSpacing: '0.08em',
  },
  pulsingRedDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#ff3366',
    boxShadow: '0 0 6px #ff3366',
    display: 'inline-block',
  },
  heroTitle: {
    fontSize: '3.2rem',
    fontWeight: 700,
    lineHeight: '1.15',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    maxWidth: '700px',
    marginBottom: '1rem',
  },
  heroActions: {
    display: 'flex',
    gap: '1.5rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
  },
  statsSection: {
    padding: '2rem 0',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
  },
  statLabel: {
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    margin: '0.4rem 0 0.8rem 0',
  },
  progressBar: {
    height: '4px',
    background: 'rgba(100, 116, 139, 0.15)',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '0.5rem',
  },
  progressFill: {
    height: '100%',
    background: 'var(--primary)',
  },
  statSub: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  servicesSection: {
    padding: '6rem 0',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: '2.25rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  sectionDivider: {
    width: '80px',
    height: '3px',
    background: 'var(--primary)',
    margin: '1rem 0 1.2rem 0',
    boxShadow: '0 0 10px var(--primary-glow)',
  },
  sectionSubtitle: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: '600px',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '2rem',
  },
  serviceCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  serviceIconContainer: {
    width: '50px',
    height: '50px',
    borderRadius: '8px',
    background: 'rgba(0, 255, 204, 0.05)',
    border: '1px solid rgba(0, 255, 204, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'inset 0 0 8px rgba(0, 255, 204, 0.03)',
  },
  serviceTitle: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  serviceText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    flexGrow: 1,
  },
  serviceList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginTop: '0.5rem',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '1rem',
  },
  serviceListItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  trustSection: {
    padding: '3rem 0',
    background: 'var(--bg-deep)',
    borderTop: '1px solid var(--border-cyber)',
    borderBottom: '1px solid var(--border-cyber)',
  },
  trustTitle: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.15em',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  trustGrid: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '3rem',
  },
  trustBadge: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    border: '1px solid var(--border-cyber)',
    padding: '0.5rem 1.2rem',
    borderRadius: '4px',
    background: 'var(--bg-card)',
  },
  ctaSection: {
    padding: '6rem 0 8rem 0',
  },
  ctaCard: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3.5rem 2rem',
    maxWidth: '850px',
    margin: '0 auto',
  },
  ctaHeading: {
    fontSize: '1.85rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  ctaText: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    maxWidth: '600px',
  },
};
