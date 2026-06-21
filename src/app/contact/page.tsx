'use client';

import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('Penetration Testing');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setSubmitResult(null);

    const payload = {
      name,
      email,
      company,
      message: `[Requested Service: ${service}] ${message}`,
      simulated_score: 'N/A (Consulting Inquiry)',
      status: 'New'
    };

    try {
      if (!isSupabaseConfigured) {
        // Mock save
        console.log('[Demo Mode] Saving Consulting Inquiry to localstorage:', payload);
        
        const localInquiries = JSON.parse(localStorage.getItem('local_inquiries') || '[]');
        localInquiries.push({ ...payload, id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString() });
        localStorage.setItem('local_inquiries', JSON.stringify(localInquiries));

        setTimeout(() => {
          setIsSubmitting(false);
          setSubmitResult({
            success: true,
            msg: `[Demo Mode] Inquiry simulated! Submitted under service '${service}' for ${name}. Saved locally.`
          });
          setName('');
          setEmail('');
          setCompany('');
          setMessage('');
        }, 1000);
      } else {
        // Supabase DB insertion
        const { error } = await supabase!
          .from('contact_inquiries')
          .insert([payload]);

        if (error) throw error;

        setIsSubmitting(false);
        setSubmitResult({
          success: true,
          msg: 'Consultation request submitted! A cybersecurity analyst will reach out to you within 24 hours.'
        });
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch (err: unknown) {
      console.error('Submit inquiry error:', err);
      const errMsg = err instanceof Error ? err.message : 'Unknown database issue';
      setIsSubmitting(false);
      setSubmitResult({
        success: false,
        msg: `Failed to transmit request: ${errMsg}`
      });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.layoutGrid}>
          
          {/* Info Column */}
          <div style={styles.infoCol}>
            <div style={styles.terminalTag}>
              <span className="cyber-pulse-node" /> INCOMING COMMUNICATIONS ROOT
            </div>
            <h1 style={styles.mainTitle}>Secure Project Consulting</h1>
            <div style={styles.divider} />
            <p style={styles.text}>
              Initiate a tactical offensive engagement, compliance assessment, or schedule network hardening consultations with our credentialed analysts.
            </p>

            <div style={styles.infoCard}>
              <h3 style={styles.infoHeading}>SECURE COMMUNICATIONS PIPELINE</h3>
              <p style={styles.infoDesc}>
                We prioritize data privacy. All inquiries are stored on dedicated encrypted PostgreSQL instances. If required, encrypt communications using our PGP Public Key.
              </p>
              
              <div style={styles.metaBlock}>
                <div style={styles.metaRow}>
                  <span style={styles.metaLabel}>EMERGENCY INCIDENT RESPONSE:</span>
                  <span style={{ ...styles.metaVal, color: 'var(--danger)' }}>+1 (800) 555-ASG-INTEL (24/7)</span>
                </div>
                <div style={styles.metaRow}>
                  <span style={styles.metaLabel}>EMAIL:</span>
                  <span style={styles.metaVal}>defense@asgintel.net</span>
                </div>
                <div style={styles.metaRow}>
                  <span style={styles.metaLabel}>FINGERPRINT:</span>
                  <span style={styles.metaVal}>90AC B12D F0E5 89B2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="cyber-card" style={styles.formCard}>
            <h2 style={styles.formTitle}>Consultation Request</h2>
            <p style={styles.formSubtitle}>Provide project parameters for target environment scope scoping.</p>

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>FULL NAME</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="cyber-input"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>BUSINESS EMAIL</label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cyber-input"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>COMPANY NAME</label>
                <input
                  type="text"
                  placeholder="Vanguard Industries"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="cyber-input"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>PRIMARY SERVICE SCOPE</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="cyber-input"
                  style={styles.select}
                >
                  <option value="Penetration Testing">Offensive Penetration Testing</option>
                  <option value="Compliance Gap Audit">SOC 2 / ISO 27001 Readiness</option>
                  <option value="Cloud Security Architecture">Cloud Configuration Hardening</option>
                  <option value="Incident Response Plan">Active Threat Hunting & Incident Response</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>MESSAGE / PROJECT BOUNDARIES</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your network infrastructure, codebase repos, or timeline target..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="cyber-input"
                  style={{ resize: 'none' }}
                />
              </div>

              <button type="submit" disabled={isSubmitting} className="cyber-btn" style={{ width: '100%', marginTop: '0.5rem' }}>
                {isSubmitting ? 'Transmitting Inbound Stream...' : 'Initialize Scoping Discussion'}
              </button>
            </form>

            {submitResult && (
              <div style={{
                ...styles.resultMsg,
                borderColor: submitResult.success ? 'var(--success)' : 'var(--danger)',
                background: submitResult.success ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)'
              }}>
                {submitResult.msg}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    padding: '4rem 0 6rem 0',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '4rem',
    alignItems: 'start',
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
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
    alignSelf: 'flex-start',
  },
  mainTitle: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    lineHeight: '1.2',
  },
  divider: {
    width: '60px',
    height: '3px',
    background: 'var(--primary)',
    boxShadow: '0 0 10px var(--primary-glow)',
  },
  text: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  infoCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-cyber)',
    borderRadius: '8px',
    padding: '1.8rem',
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  infoHeading: {
    fontSize: '0.85rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    fontWeight: 700,
    letterSpacing: '0.08em',
  },
  infoDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  metaBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '1rem',
    marginTop: '0.5rem',
  },
  metaRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  metaLabel: {
    fontSize: '0.65rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    fontWeight: 'bold',
  },
  metaVal: {
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-primary)',
  },
  formCard: {
    padding: '2.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  formTitle: {
    fontSize: '1.6rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  formSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginTop: '-0.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    width: '100%',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: {
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    fontWeight: 600,
    letterSpacing: '0.05em',
  },
  select: {
    appearance: 'none',
    WebkitAppearance: 'none',
    backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
  },
  resultMsg: {
    padding: '0.8rem 1rem',
    borderRadius: '4px',
    border: '1px solid',
    fontSize: '0.85rem',
    lineHeight: '1.4',
    marginTop: '0.5rem',
  },
};
