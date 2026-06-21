'use client';

import React from 'react';

export default function Services() {
  return (
    <div style={styles.page}>
      {/* Services Header */}
      <section style={styles.headerSection}>
        <div style={styles.container}>
          <div style={styles.tag}>CYBER DEFENSE SCHEMAS</div>
          <h1 style={styles.title}>Our Cybersecurity Capabilities</h1>
          <div style={styles.divider} />
          <p style={styles.subtitle}>
            ASG offers bespoke offensive and defensive security operations. Select a structured scope or request custom scoping.
          </p>
        </div>
      </section>

      {/* Detail Grid */}
      <section style={styles.detailsSection}>
        <div style={styles.container}>
          <div style={styles.grid}>
            {serviceDetails.map((service, index) => (
              <div key={index} className="cyber-card" style={styles.detailCard}>
                <div style={styles.iconBox}>{service.icon}</div>
                <h2 style={styles.cardTitle}>{service.title}</h2>
                <p style={styles.cardDesc}>{service.description}</p>
                <ul style={styles.featureList}>
                  {service.details.map((detail, idx) => (
                    <li key={idx} style={styles.featureItem}>
                      <span className="cyber-pulse-node" style={{ width: '6px', height: '6px' }} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section style={styles.faqSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Frequently Scoped Questions</h2>
            <div style={styles.sectionDivider} />
          </div>

          <div style={styles.faqGrid}>
            {faqs.map((faq, idx) => (
              <div key={idx} className="cyber-card" style={styles.faqCard}>
                <h3 style={styles.faqQuestion}>
                  <span style={{ color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>Q// </span>
                  {faq.q}
                </h3>
                <p style={styles.faqAnswer}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const serviceDetails = [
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
    details: ['OWASP Top 10 Auditing', 'Session Security Verification', 'Cross-Site Scripting (XSS) Defenses', 'CSRF & Injection Escalation Maps']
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
    details: ['BOLA / IDOR Verification', 'Rate Limiting Assurances', 'gRPC & GraphQL Schema Scans', 'Token & HMAC Impersonation Checks']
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
    details: ['Binary Decompilation Analysis', 'Keychain / Keystore Security', 'Local Data Exfiltration Tests', 'Android/iOS OS Compatibility Hardening']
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
    details: ['AD Privilege Escalation Probes', 'Internal Pivot Emulations', 'External Port Exposure Maps', 'Firewall Policy & NAT Auditing']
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
    details: ['Spear-Phishing Operations', 'Physical Breach Scenarios', 'Security Operations Response Testing', 'Defensive Evasion Emulations']
  },
  {
    title: 'Cloud Security Posture Management & Architecture Audit',
    description: 'Analyzing AWS, GCP, and Azure permissions, container configurations, and Infrastructure-as-Code scripts.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
        <path d="M17.5 19A5.5 5.5 0 0 0 18 8.02a7.5 7.5 0 0 0-14.53-.01A5.5 5.5 0 0 0 4 19h13.5Z" />
      </svg>
    ),
    details: ['IAM Access Reviews', 'Kubernetes Architecture Scans', 'Terraform Configuration Auditing', 'Container Registry Scanning Integration']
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
    details: ['Public Exposure Scanning', 'Leaked Credentials Lookup', 'Social Engineering Maps', 'Domain DNS Footprint Cataloging']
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
    details: ['Firmware Insecure Key Lookups', 'Zigbee & BLE Protocol Analysis', 'Hardware BUS Sniffing Scans', 'RF Signal Replay Vulnerability Checks']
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
    details: ['Manual Security Code Review', 'Secret Key Ingestion Audits', 'SAST Verification Pipelines', 'Dynamic Dependency Defect Maps']
  }
];

const faqs = [
  {
    q: 'What is the standard duration of an assessment?',
    a: 'Automated vulnerability assessments execute within 48 hours. Deep manual penetration tests typically span 5 to 10 business days depending on the breadth of the API endpoints and active directory scope.'
  },
  {
    q: 'How does ASG protect scoping data?',
    a: 'All vulnerability logs and scoping documents are hosted on encrypted volumes using AES-256 with key schedules kept under strict access controls. Report summaries are signed and distributed via PGP.'
  },
  {
    q: 'Is there a support structure post-assessment?',
    a: 'Yes. Our reports detail line-by-line remediation steps. In the Tactical and Continuous plans, we host a review session and run automated verification testing to ensure patches are fully operational.'
  }
];

const styles: Record<string, React.CSSProperties> = {
  page: {
    padding: '3rem 0 6rem 0',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
  },
  headerSection: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  tag: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    border: '1px solid rgba(0, 255, 204, 0.2)',
    padding: '0.35rem 0.75rem',
    borderRadius: '4px',
    background: 'rgba(0, 255, 204, 0.02)',
    display: 'inline-block',
    letterSpacing: '0.1em',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  divider: {
    width: '60px',
    height: '3px',
    background: 'var(--primary)',
    margin: '1rem auto 1.5rem auto',
    boxShadow: '0 0 10px var(--primary-glow)',
  },
  subtitle: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  detailsSection: {
    marginBottom: '5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  detailCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    padding: '2.5rem 2rem',
  },
  iconBox: {
    width: '45px',
    height: '45px',
    borderRadius: '6px',
    border: '1px solid var(--border-cyber)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0, 255, 204, 0.03)',
  },
  cardTitle: {
    fontSize: '1.3rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  cardDesc: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  featureList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '1.2rem',
    marginTop: '0.5rem',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  pricingSection: {
    padding: '5rem 0',
    background: 'var(--bg-deep)',
    borderTop: '1px solid var(--border-cyber)',
    borderBottom: '1px solid var(--border-cyber)',
    marginBottom: '5rem',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '3.5rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  sectionDivider: {
    width: '60px',
    height: '3px',
    background: 'var(--primary)',
    margin: '0.8rem auto 0 auto',
  },
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2.5rem',
    alignItems: 'stretch',
  },
  priceCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '3rem 2rem',
    position: 'relative',
    height: '100%',
  },
  featuredLabel: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    fontSize: '0.65rem',
    fontFamily: 'var(--font-mono)',
    background: 'var(--primary)',
    color: 'var(--bg-deep)',
    fontWeight: 'bold',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
    letterSpacing: '0.05em',
  },
  planName: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  priceRow: {
    display: 'flex',
    alignItems: 'baseline',
    margin: '1.5rem 0 1rem 0',
  },
  priceValue: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
  },
  pricePeriod: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    marginLeft: '4px',
  },
  planDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '1.5rem',
  },
  planDivider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.05)',
    marginBottom: '1.5rem',
  },
  planFeatures: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    marginBottom: '2rem',
  },
  planFeatureItem: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  faqSection: {
    padding: '2rem 0',
  },
  faqGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    marginTop: '1rem',
  },
  faqCard: {
    padding: '2rem',
    background: 'var(--bg-card)',
  },
  faqQuestion: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: '1rem',
    lineHeight: '1.4',
  },
  faqAnswer: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
};
