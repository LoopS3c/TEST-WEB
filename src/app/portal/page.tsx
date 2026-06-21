'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface Project {
  id?: string;
  project_name: string;
  status: string;
  progress: number;
  assigned_analyst: string;
  scheduled_start: string;
  report_url: string | null;
}

interface PortalUser {
  id: string;
  email?: string;
}

const mockProjects: Project[] = [
  {
    project_name: 'External Penetration Assessment',
    status: 'In Progress',
    progress: 65,
    assigned_analyst: 'Marcus Vance (OSCP)',
    scheduled_start: '2026-06-12',
    report_url: null
  },
  {
    project_name: 'Cloud Infrastructure IAM Audit',
    status: 'Completed',
    progress: 100,
    assigned_analyst: 'Elena Rostova (OSCE)',
    scheduled_start: '2026-05-20',
    report_url: '#'
  },
  {
    project_name: 'SOC 2 Compliance Alignment',
    status: 'Scheduled',
    progress: 0,
    assigned_analyst: 'Devon Shaw (CISA)',
    scheduled_start: '2026-07-05',
    report_url: null
  }
];

export default function Portal() {
  const router = useRouter();
  
  // Auth state
  const [user, setUser] = useState<PortalUser | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // Dashboard state
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [analystMessage, setAnalystMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const loadProjects = useCallback(async (currentUser: PortalUser) => {
    setIsLoadingProjects(true);
    if (!isSupabaseConfigured) {
      // Load mock projects or fetch from localstorage
      const stored = localStorage.getItem(`demo_projects_${currentUser.email}`);
      if (stored) {
        setProjects(JSON.parse(stored));
      } else {
        localStorage.setItem(`demo_projects_${currentUser.email}`, JSON.stringify(mockProjects));
        setProjects(mockProjects);
      }
      setIsLoadingProjects(false);
    } else {
      try {
        const { data, error } = await supabase!
          .from('client_projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && data.length > 0) {
          setProjects(data);
        } else {
          // If no projects exist in database yet, let's insert mock ones for visual convenience
          const insertPayload = mockProjects.map(p => ({
            ...p,
            user_id: currentUser.id
          }));

          const { data: insertedData, error: insertError } = await supabase!
            .from('client_projects')
            .insert(insertPayload)
            .select();

          if (!insertError && insertedData) {
            setProjects(insertedData);
          } else {
            setProjects(mockProjects); // Fallback to memory
          }
        }
      } catch (err: unknown) {
        console.error('Error fetching projects:', err);
        setProjects(mockProjects); // Fallback
      } finally {
        setIsLoadingProjects(false);
      }
    }
  }, []);

  useEffect(() => {
    // Check initial session
    if (!isSupabaseConfigured) {
      const demoUser = localStorage.getItem('demo_user');
      if (demoUser) {
        const parsedUser = JSON.parse(demoUser);
        setTimeout(() => {
          setUser(parsedUser);
          loadProjects(parsedUser);
        }, 0);
      }
    } else {
      supabase?.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setUser(session.user);
          loadProjects(session.user);
        }
      });

      const { data: { subscription } } = supabase!.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          loadProjects(session.user);
        } else {
          setProjects([]);
        }
      });

      return () => subscription.unsubscribe();
    }
  }, [loadProjects]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthLoading(true);

    try {
      if (!isSupabaseConfigured) {
        // Mock Auth Flow
        const demoUserPayload = { email, id: 'demo-' + Math.random().toString(36).substr(2, 9) };
        localStorage.setItem('demo_user', JSON.stringify(demoUserPayload));
        setUser(demoUserPayload);
        loadProjects(demoUserPayload);
        
        // Dispatch event so Navbar updates
        window.dispatchEvent(new Event('demo-auth-change'));
      } else {
        if (isRegistering) {
          const { data, error } = await supabase!.auth.signUp({
            email,
            password,
          });
          if (error) throw error;
          if (data.user) {
            setUser(data.user);
            loadProjects(data.user);
          }
        } else {
          const { data, error } = await supabase!.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          if (data.user) {
            setUser(data.user);
            loadProjects(data.user);
          }
        }
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Authentication failed';
      setAuthError(errMsg);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!isSupabaseConfigured) {
      localStorage.removeItem('demo_user');
      setUser(null);
      setProjects([]);
      window.dispatchEvent(new Event('demo-auth-change'));
      router.push('/');
    } else {
      await supabase?.auth.signOut();
      router.push('/');
    }
  };

  const handleSendAnalystMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!analystMessage) return;
    
    // Simulate sending message to project database
    console.log('[Portal Message Sent]:', analystMessage);
    setMessageSent(true);
    setAnalystMessage('');
    setTimeout(() => setMessageSent(false), 4000);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'in progress': return 'var(--primary)';
      case 'completed': return 'var(--success)';
      case 'scheduled': return 'var(--warning)';
      default: return 'var(--text-muted)';
    }
  };

  // Auth Screen
  if (!user) {
    return (
      <div style={styles.authPage}>
        <div className="cyber-card" style={styles.authCard}>
          <div style={styles.authHeader}>
            <span className="cyber-pulse-node" />
            <h1 style={styles.authTitle}>SECURE ENTRY NODE</h1>
          </div>
          <p style={styles.authSubtitle}>
            {isRegistering 
              ? 'Provision a new client database record with password authentication.' 
              : 'Supply authorization credentials to access active project tracking.'}
          </p>

          <form onSubmit={handleAuth} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>CLIENT ENDPOINT EMAIL</label>
              <input
                type="email"
                required
                placeholder="client@enterprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-input"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>PASSPHRASE HASH key</label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="cyber-input"
              />
            </div>

            <button type="submit" disabled={isAuthLoading} className="cyber-btn" style={{ width: '100%', marginTop: '0.5rem' }}>
              {isAuthLoading ? 'Authenticating Tunnel...' : (isRegistering ? 'Register Client Session' : 'Establish Authenticated Session')}
            </button>
          </form>

          {authError && <div style={styles.errorAlert}>{authError}</div>}
          
          {!isSupabaseConfigured && (
            <div style={styles.demoWarning}>
              <strong>DEMO Fallback Mode:</strong> Supabase API keys are missing. Any email/password will instantly authenticate you locally and spin up mock client projects.
            </div>
          )}

          <div style={styles.toggleAuth}>
            {isRegistering ? (
              <>Already have a portal record? <span onClick={() => setIsRegistering(false)} style={styles.toggleLink}>Login</span></>
            ) : (
              <>Need portal authentication? <span onClick={() => setIsRegistering(true)} style={styles.toggleLink}>Sign Up</span></>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div style={styles.dashboardPage}>
      <div style={styles.container}>
        
        {/* Dash Header */}
        <div style={styles.dashHeader}>
          <div>
            <div style={styles.terminalTag}>
              <span className="cyber-pulse-node" /> PORTAL: ENCRYPTED // NODE: SECURE
            </div>
            <h1 style={styles.dashTitle}>Client Security Dashboard</h1>
            <p style={styles.dashSub}>Authenticated Session: <span style={{ color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>{user.email}</span></p>
          </div>
          <button onClick={handleSignOut} style={styles.signOutBtn}>
            Close Portal Session
          </button>
        </div>

        {!isSupabaseConfigured && (
          <div style={styles.bannerAlert}>
            <strong>Note:</strong> Running in demo mode. Database reads/writes are mocked locally. Set up your Supabase project in your environment variables to link live records.
          </div>
        )}

        <div style={styles.grid}>
          {/* Projects Column */}
          <div style={styles.projectsCol}>
            <h2 style={styles.sectionHeader}>Active Cybersecurity Scopes</h2>
            
            {isLoadingProjects ? (
              <div style={styles.loading}>Connecting to secure tables...</div>
            ) : (
              <div style={styles.projectsList}>
                {projects.map((proj, idx) => (
                  <div key={idx} className="cyber-card" style={styles.projectCard}>
                    <div style={styles.projHeader}>
                      <h3 style={styles.projTitle}>{proj.project_name}</h3>
                      <span style={{
                        ...styles.statusBadge,
                        borderColor: getStatusColor(proj.status),
                        color: getStatusColor(proj.status)
                      }}>
                        {proj.status.toUpperCase()}
                      </span>
                    </div>

                    <div style={styles.projMeta}>
                      <div>
                        <span style={styles.metaLabel}>ASSIGNED LEAD:</span>
                        <span style={styles.metaVal}>{proj.assigned_analyst}</span>
                      </div>
                      <div>
                        <span style={styles.metaLabel}>COMMENCEMENT DATE:</span>
                        <span style={styles.metaVal}>{proj.scheduled_start}</span>
                      </div>
                    </div>

                    <div style={styles.progressContainer}>
                      <div style={styles.progressLabelRow}>
                        <span style={styles.progressText}>Audit Checklist Completeness</span>
                        <span style={styles.progressVal}>{proj.progress}%</span>
                      </div>
                      <div style={styles.progressBar}>
                        <div style={{
                          ...styles.progressFill,
                          width: `${proj.progress}%`,
                          background: proj.progress === 100 ? 'var(--success)' : 'var(--primary)',
                          boxShadow: proj.progress === 100 ? '0 0 10px rgba(16, 185, 129, 0.4)' : '0 0 10px var(--primary-glow)'
                        }} />
                      </div>
                    </div>

                    {proj.report_url && (
                      <a href="#" onClick={(e) => { e.preventDefault(); alert('Simulated Report Download Started: Report has been verified and signed via PGP.'); }} style={styles.downloadBtn}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download PGP-Signed Vulnerability Report (.PDF)
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Column */}
          <div style={styles.sidebarCol}>
            
            {/* Analyst Communication Box */}
            <div className="cyber-card" style={styles.analystCard}>
              <h3 style={styles.sideCardHeading}>Encrypted Security Channel</h3>
              <p style={styles.sideCardText}>
                Transmit secure inquiries or scoping modifications directly to your assigned engineering cluster.
              </p>

              <form onSubmit={handleSendAnalystMessage} style={styles.sideForm}>
                <textarea
                  rows={4}
                  required
                  placeholder="Encrypt message payload..."
                  value={analystMessage}
                  onChange={(e) => setAnalystMessage(e.target.value)}
                  className="cyber-input"
                  style={{ resize: 'none', fontSize: '0.85rem' }}
                />
                <button type="submit" className="cyber-btn cyber-btn-secondary" style={{ width: '100%' }}>
                  Sign & Send Package
                </button>
              </form>

              {messageSent && (
                <div style={styles.successMessage}>
                  Message signed using session token and transmitted. Node response expected within 4 hours.
                </div>
              )}
            </div>

            {/* Sec-Ops Alerts Box */}
            <div className="cyber-card" style={styles.alertsCard}>
              <h3 style={styles.sideCardHeading}>Global Sec-Ops Intel</h3>
              <div style={styles.alertList}>
                <div style={styles.alertItem}>
                  <div style={styles.alertMeta}>
                    <span style={styles.alertNode}>NODE-14</span>
                    <span style={styles.alertTime}>12m ago</span>
                  </div>
                  <p style={styles.alertDesc}>Active brute-force attempt blocked on port 22.</p>
                </div>
                <div style={styles.alertItem}>
                  <div style={styles.alertMeta}>
                    <span style={styles.alertNode}>CORE-CNS</span>
                    <span style={styles.alertTime}>1h ago</span>
                  </div>
                  <p style={styles.alertDesc}>SSL Cipher Suite audit validated. Strength: Grade A.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  authPage: {
    padding: '6rem 2rem 8rem 2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  authCard: {
    maxWidth: '480px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  authHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
  },
  authTitle: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    letterSpacing: '0.08em',
  },
  authSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginTop: '-0.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: {
    fontSize: '0.65rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
  },
  errorAlert: {
    padding: '0.6rem 0.8rem',
    border: '1px solid var(--danger)',
    color: 'var(--danger)',
    fontSize: '0.8rem',
    borderRadius: '4px',
    background: 'rgba(239, 68, 68, 0.05)',
  },
  demoWarning: {
    fontSize: '0.8rem',
    color: 'var(--warning)',
    lineHeight: '1.5',
    border: '1px dashed rgba(245, 158, 11, 0.3)',
    padding: '0.75rem',
    borderRadius: '4px',
    background: 'rgba(245, 158, 11, 0.03)',
  },
  toggleAuth: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    marginTop: '0.5rem',
  },
  toggleLink: {
    color: 'var(--primary)',
    fontWeight: 'bold',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  dashboardPage: {
    padding: '3rem 0 6rem 0',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
    padding: '0 2rem',
  },
  dashHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.5rem',
    borderBottom: '1px solid var(--border-cyber)',
    paddingBottom: '2rem',
    marginBottom: '2rem',
  },
  terminalTag: {
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    border: '1px solid rgba(0, 255, 204, 0.25)',
    padding: '0.3rem 0.6rem',
    borderRadius: '4px',
    background: 'rgba(0, 255, 204, 0.04)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    letterSpacing: '0.08em',
    marginBottom: '0.8rem',
  },
  dashTitle: {
    fontSize: '2.2rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  dashSub: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginTop: '0.4rem',
  },
  signOutBtn: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: 'var(--danger)',
    padding: '0.6rem 1.4rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 600,
    transition: 'all 0.2s ease',
  },
  bannerAlert: {
    padding: '0.8rem 1.2rem',
    border: '1px dashed rgba(245, 158, 11, 0.4)',
    background: 'rgba(245, 158, 11, 0.05)',
    color: 'var(--warning)',
    fontSize: '0.85rem',
    borderRadius: '6px',
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
  },
  projectsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  sectionHeader: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  loading: {
    fontSize: '0.9rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    padding: '2rem 0',
  },
  projectsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  projectCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  projHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  },
  projTitle: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  statusBadge: {
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    border: '1px solid',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  projMeta: {
    display: 'flex',
    gap: '2.5rem',
    flexWrap: 'wrap',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '1rem',
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  progressLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
  },
  progressText: {
    color: 'var(--text-secondary)',
  },
  progressVal: {
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
  },
  progressBar: {
    height: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  downloadBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--primary)',
    fontSize: '0.85rem',
    fontWeight: 600,
    marginTop: '0.5rem',
    alignSelf: 'flex-start',
    textDecoration: 'underline',
    cursor: 'pointer',
  },
  sidebarCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  analystCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  sideCardHeading: {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  sideCardText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  sideForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  successMessage: {
    padding: '0.6rem 0.8rem',
    border: '1px solid var(--success)',
    background: 'rgba(16, 185, 129, 0.05)',
    color: 'var(--success)',
    fontSize: '0.8rem',
    borderRadius: '4px',
    lineHeight: '1.4',
  },
  alertsCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  alertList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  alertItem: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    paddingBottom: '0.8rem',
  },
  alertMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.65rem',
    fontFamily: 'var(--font-mono)',
    marginBottom: '0.2rem',
  },
  alertNode: {
    color: 'var(--primary)',
    fontWeight: 'bold',
  },
  alertTime: {
    color: 'var(--text-muted)',
  },
  alertDesc: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.3',
  },
};
