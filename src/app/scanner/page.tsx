'use client';

import React, { useState, useEffect, useRef } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface LogLine {
  text: string;
  type: 'info' | 'scan' | 'ok' | 'warn' | 'fail';
}

export default function Scanner() {
  const [domain, setDomain] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [progress, setProgress] = useState(0);
  
  // Lead Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('We recently ran a simulation audit on our domain and would like to review the remediation steps.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; msg: string } | null>(null);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const runSimulation = (targetDomain: string) => {
    setIsScanning(true);
    setScanComplete(false);
    setLogs([]);
    setProgress(0);
    setSubmitResult(null);

    const simulationSteps: { text: string; type: 'info' | 'scan' | 'ok' | 'warn' | 'fail'; delay: number }[] = [
      { text: `Initializing ASG Cloud Scanning Agent v5.1.0-sec on Node-West...`, type: 'info', delay: 400 },
      { text: `Resolving DNS for target target: ${targetDomain}...`, type: 'scan', delay: 600 },
      { text: `DNS resolved. IPv4 address identified: 104.21.32.148 (Cloudflare CDN detected)`, type: 'ok', delay: 800 },
      { text: `Checking DNS Zone security controls...`, type: 'scan', delay: 500 },
      { text: `DMARC policy check failed. Email spoofing risk: HIGH`, type: 'fail', delay: 700 },
      { text: `DNSSEC disabled. Domain hijacking risk: MEDIUM`, type: 'warn', delay: 600 },
      { text: `Analyzing SSL/TLS Configuration for port 443...`, type: 'scan', delay: 800 },
      { text: `TLS 1.3 handshake successful. Cipher suite: TLS_AES_256_GCM_SHA384`, type: 'ok', delay: 600 },
      { text: `Cert Issuer: Let's Encrypt Authority. Expires: 28 Days.`, type: 'warn', delay: 700 },
      { text: `Probing logical services ports: [21, 22, 80, 443, 8080]...`, type: 'scan', delay: 1000 },
      { text: `Port 21 (FTP): CLOSED. Port 22 (SSH): FILTERED (Knocking active).`, type: 'ok', delay: 600 },
      { text: `Port 8080 (HTTP-Alt): OPEN (HTTP 403 Forbidden returned). Probe completed.`, type: 'warn', delay: 800 },
      { text: `Auditing HTTP Security Headers...`, type: 'scan', delay: 900 },
      { text: `Header Missing: Strict-Transport-Security (HSTS) missing or configured below 1 year.`, type: 'fail', delay: 700 },
      { text: `Header Missing: X-Content-Type-Options is not enforced.`, type: 'fail', delay: 500 },
      { text: `Content-Security-Policy (CSP) is active but contains 'unsafe-inline' scripts.`, type: 'warn', delay: 600 },
      { text: `Sec-Audit simulation finished. Threat score calculation finalized.`, type: 'info', delay: 800 }
    ];

    let currentStep = 0;
    let accumulatedTime = 0;

    simulationSteps.forEach((step) => {
      accumulatedTime += step.delay;
      setTimeout(() => {
        setLogs((prev) => [...prev, { text: step.text, type: step.type }]);
        setProgress(Math.round(((currentStep + 1) / simulationSteps.length) * 100));
        currentStep++;

        if (currentStep === simulationSteps.length) {
          setTimeout(() => {
            setIsScanning(false);
            setScanComplete(true);
          }, 800);
        }
      }, accumulatedTime);
    });
  };

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain) return;
    
    // Quick sanitization
    const cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
    setDomain(cleanDomain);
    runSimulation(cleanDomain);
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    setSubmitResult(null);

    const payload = {
      name,
      email,
      company,
      message,
      simulated_score: 'C+ (Medium Risk)',
      status: 'New'
    };

    try {
      if (!isSupabaseConfigured) {
        // Mock save
        console.log('[Demo Mode] Saved Inquiry payload to localstorage:', payload);
        
        // Retrieve or initialize local database
        const localInquiries = JSON.parse(localStorage.getItem('local_inquiries') || '[]');
        localInquiries.push({ ...payload, id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString() });
        localStorage.setItem('local_inquiries', JSON.stringify(localInquiries));

        setTimeout(() => {
          setIsSubmitting(false);
          setSubmitResult({
            success: true,
            msg: `[Demo Mode] Simulated audit lead submitted! Score of 'C+' and email '${email}' recorded locally.`
          });
          setName('');
          setEmail('');
          setCompany('');
        }, 1000);
      } else {
        // Supabase database insert
        const { error } = await supabase!
          .from('contact_inquiries')
          .insert([payload]);

        if (error) throw error;

        setIsSubmitting(false);
        setSubmitResult({
          success: true,
          msg: 'Audit details logged successfully! An analyst will contact you shortly with the full vulnerability report.'
        });
        setName('');
        setEmail('');
        setCompany('');
      }
    } catch (err: unknown) {
      console.error('Lead submission error:', err);
      const errMsg = err instanceof Error ? err.message : 'Unknown error';
      setIsSubmitting(false);
      setSubmitResult({
        success: false,
        msg: `Database upload failed: ${errMsg}`
      });
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'info': return 'var(--text-muted)';
      case 'scan': return 'var(--secondary)';
      case 'ok': return 'var(--success)';
      case 'warn': return 'var(--warning)';
      case 'fail': return 'var(--danger)';
      default: return 'var(--text-primary)';
    }
  };

  const getLogPrefix = (type: string) => {
    switch (type) {
      case 'info': return '[*]';
      case 'scan': return '[~] SCANNING:';
      case 'ok': return '[+] SUCCESS:';
      case 'warn': return '[!] WARNING:';
      case 'fail': return '[-] CRITICAL:';
      default: return '[-]';
    }
  };

  return (
    <div style={styles.page}>
      <section style={styles.headerSection}>
        <div style={styles.container}>
          <h1 style={styles.title}>External Threat Emulation Node</h1>
          <div style={styles.divider} />
          <p style={styles.subtitle}>
            Enter your public facing root domain. The emulated agent will check public MX records, port response headers, SSL configurations, and report structural vulnerabilities.
          </p>
        </div>
      </section>

      <section style={styles.contentSection}>
        <div style={styles.container}>
          
          {/* Input Form */}
          {!isScanning && !scanComplete && (
            <div style={styles.searchCard} className="cyber-card">
              <form onSubmit={handleStartScan} style={styles.formInline}>
                <div style={{ flexGrow: 1, position: 'relative' }}>
                  <input
                    type="text"
                    required
                    placeholder="e.g. yourcompany.com"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="cyber-input"
                    style={styles.searchInput}
                  />
                </div>
                <button type="submit" className="cyber-btn" style={styles.searchButton}>
                  Initialize Scan Node
                </button>
              </form>
              <div style={styles.note}>
                By running this scan, you verify that you possess authority or permission to inspect the public configurations of this domain. All simulation data is stored in accordance with your database policies.
              </div>
            </div>
          )}

          {/* Scanning Terminal Visuals */}
          {(isScanning || (scanComplete && logs.length > 0)) && (
            <div style={styles.terminalContainer} className="scanner-effect">
              {/* Terminal Title Bar */}
              <div style={styles.terminalHeader}>
                <div style={styles.terminalDots}>
                  <span style={{ ...styles.termDot, backgroundColor: '#ff5f56' }} />
                  <span style={{ ...styles.termDot, backgroundColor: '#ffbd2e' }} />
                  <span style={{ ...styles.termDot, backgroundColor: '#27c93f' }} />
                </div>
                <span style={styles.terminalTitle}>asg-scanner@defense-node-west:~</span>
                <span style={styles.terminalIndicator}>
                  {isScanning ? `${progress}% RUNNING` : 'COMPLETED'}
                </span>
              </div>

              {/* Terminal Logs */}
              <div style={styles.terminalBody}>
                {logs.map((log, index) => (
                  <div key={index} style={{ ...styles.terminalLine, color: getLogColor(log.type) }}>
                    <span style={styles.terminalPrefix}>{getLogPrefix(log.type)}</span>
                    <span style={{ marginLeft: '8px' }}>{log.text}</span>
                  </div>
                ))}
                {isScanning && (
                  <div style={styles.terminalCursorLine}>
                    <span style={styles.terminalPrefix}>[~]</span>
                    <span style={styles.terminalCursor} />
                  </div>
                )}
                <div ref={terminalEndRef} />
              </div>

              {/* Progress Loading Bar */}
              {isScanning && (
                <div style={styles.terminalProgressBar}>
                  <div style={{ ...styles.terminalProgressFill, width: `${progress}%` }} />
                </div>
              )}
            </div>
          )}

          {/* Scan Results and Lead Capture Card */}
          {scanComplete && (
            <div style={styles.resultContainer}>
              <div style={styles.resultGrid}>
                {/* Score Card */}
                <div className="cyber-card" style={styles.scoreCard}>
                  <span style={styles.scoreSubTitle}>SIMULATED THREAT INDEX</span>
                  <div style={styles.gradeContainer}>
                    <span style={styles.gradeValue}>C+</span>
                    <div style={styles.gradeMeta}>
                      <span style={{ color: 'var(--warning)', fontWeight: 'bold' }}>MEDIUM RISK</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Defects Logged</span>
                    </div>
                  </div>
                  
                  <div style={styles.riskBreakdown}>
                    <div style={styles.riskItem}>
                      <span className="cyber-pulse-node cyber-pulse-node-danger" />
                      <span style={styles.riskLabel}>Critical Risks:</span>
                      <span style={styles.riskCount}>3 Detected</span>
                    </div>
                    <div style={styles.riskItem}>
                      <span className="cyber-pulse-node cyber-pulse-node-warning" />
                      <span style={styles.riskLabel}>Warnings:</span>
                      <span style={styles.riskCount}>3 Detected</span>
                    </div>
                    <div style={styles.riskItem}>
                      <span className="cyber-pulse-node" />
                      <span style={styles.riskLabel}>Secured Nodes:</span>
                      <span style={styles.riskCount}>2 Checked</span>
                    </div>
                  </div>

                  <button onClick={() => { setScanComplete(false); setIsScanning(false); }} className="cyber-btn" style={{ marginTop: 'auto', width: '100%' }}>
                    Scan Another Domain
                  </button>
                </div>

                {/* Lead Form card */}
                <div className="cyber-card" style={styles.leadCard}>
                  <h3 style={styles.leadHeader}>Request Remediation Audit Report</h3>
                  <p style={styles.leadText}>
                    Our automated node identified gaps in DMARC email defenses and HSTS server routing policies. Register below to schedule a professional analyst verification.
                  </p>

                  <form onSubmit={handleSubmitLead} style={styles.leadForm}>
                    <div style={styles.formRow}>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="cyber-input"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Business Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="cyber-input"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Company Name (Optional)"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="cyber-input"
                    />
                    <textarea
                      rows={3}
                      placeholder="Remediation request details..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="cyber-input"
                      style={{ resize: 'none' }}
                    />
                    <button type="submit" disabled={isSubmitting} className="cyber-btn cyber-btn-secondary" style={{ width: '100%' }}>
                      {isSubmitting ? 'Transmitting Secure Data...' : 'Request Detailed Mitigations'}
                    </button>
                  </form>

                  {submitResult && (
                    <div style={{
                      ...styles.resultMessage,
                      borderColor: submitResult.success ? 'var(--success)' : 'var(--danger)',
                      background: submitResult.success ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)'
                    }}>
                      {submitResult.msg}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}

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
    marginBottom: '3rem',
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
  contentSection: {
    width: '100%',
  },
  searchCard: {
    maxWidth: '750px',
    margin: '0 auto',
    padding: '2.5rem',
  },
  formInline: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '1rem',
  },
  searchInput: {
    letterSpacing: '0.05em',
    fontSize: '1.1rem',
  },
  searchButton: {
    padding: '0 2rem',
    minWidth: '220px',
  },
  note: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    lineHeight: '1.5',
    textAlign: 'left',
  },
  terminalContainer: {
    maxWidth: '850px',
    margin: '0 auto',
    background: 'rgba(5, 7, 18, 0.95)',
    border: '1px solid var(--border-cyber-active)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 15px rgba(0, 255, 204, 0.1)',
  },
  terminalHeader: {
    background: '#121626',
    padding: '0.8rem 1.2rem',
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  terminalDots: {
    display: 'flex',
    gap: '6px',
  },
  termDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  terminalTitle: {
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
    marginLeft: '1.5rem',
    flexGrow: 1,
  },
  terminalIndicator: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
  },
  terminalBody: {
    padding: '1.5rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    minHeight: '320px',
    maxHeight: '450px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    backgroundColor: '#070a14',
    textAlign: 'left',
  },
  terminalLine: {
    lineHeight: '1.5',
    wordBreak: 'break-all',
  },
  terminalPrefix: {
    color: 'var(--text-muted)',
  },
  terminalCursorLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  terminalCursor: {
    display: 'inline-block',
    width: '8px',
    height: '15px',
    backgroundColor: 'var(--primary)',
    animation: 'cyberPulse 1s infinite',
  },
  terminalProgressBar: {
    height: '4px',
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  terminalProgressFill: {
    height: '100%',
    backgroundColor: 'var(--primary)',
    transition: 'width 0.3s ease',
  },
  resultContainer: {
    maxWidth: '950px',
    margin: '0 auto',
    animation: 'cyberPulse 1s ease-out 1',
  },
  resultGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  scoreCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '2.5rem',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  scoreSubTitle: {
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.15em',
  },
  gradeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    margin: '2rem 0',
  },
  gradeValue: {
    fontSize: '5rem',
    fontWeight: 800,
    color: 'var(--warning)',
    lineHeight: 1,
    textShadow: '0 0 20px rgba(245, 158, 11, 0.3)',
  },
  gradeMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  riskBreakdown: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '2rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '1.5rem',
  },
  riskItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
  },
  riskLabel: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    flexGrow: 1,
  },
  riskCount: {
    fontSize: '0.9rem',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
  },
  leadCard: {
    padding: '2.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  leadHeader: {
    fontSize: '1.4rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  leadText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  leadForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  formRow: {
    display: 'flex',
    gap: '1rem',
  },
  resultMessage: {
    padding: '0.8rem 1rem',
    borderRadius: '4px',
    border: '1px solid',
    fontSize: '0.85rem',
    lineHeight: '1.4',
    marginTop: '0.5rem',
  },
};
