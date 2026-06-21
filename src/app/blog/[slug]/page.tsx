import React from 'react';
import Link from 'next/link';

interface ArticleData {
  title: string;
  published_at: string;
  author: string;
  read_time: string;
  summary: string;
  content: React.ReactNode;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const article = articles[slug as keyof typeof articles] || null;

  if (!article) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <h1 style={{ color: 'var(--text-primary)' }}>Advisory Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '1.5rem 0' }}>
            The requested threat advisory token is either expired or does not exist on this node.
          </p>
          <Link href="/blog" className="cyber-btn">
            Back to Advisories Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Back Link */}
        <Link href="/blog" style={styles.backLink}>
          ← BACK TO THREAT FEED
        </Link>

        <div style={styles.layoutGrid}>
          {/* Article body */}
          <article className="cyber-card" style={styles.articleCard}>
            <div style={styles.metaRow}>
              <span>{article.published_at}</span>
              <span>•</span>
              <span>{article.read_time}</span>
              <span>•</span>
              <span style={{ color: 'var(--primary)' }}>ASG INTEL SEC-NODE</span>
            </div>

            <h1 style={styles.articleTitle}>{article.title}</h1>
            
            <div style={styles.authorBadge}>
              <span className="cyber-pulse-node" style={{ marginRight: '8px' }} />
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{article.author}</span>
            </div>

            <div style={styles.divider} />

            <div style={styles.articleContent}>
              {article.content}
            </div>
          </article>

          {/* Sidebar CTA */}
          <aside style={styles.sidebar}>
            <div className="cyber-card" style={styles.ctaCard}>
              <h3 style={styles.ctaTitle}>Assess Your Infrastructure</h3>
              <p style={styles.ctaText}>
                Are you vulnerable to the exploit vectors discussed in this advisory? ASG performs deep target penetration testing to identify and patch these exposures before adversaries strike.
              </p>
              <div style={styles.divider} />
              <Link href="/contact" className="cyber-btn" style={{ width: '100%' }}>
                Request Consultation
              </Link>
            </div>
          </aside>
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
  backLink: {
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    marginBottom: '2rem',
    display: 'inline-block',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr',
    gap: '2.5rem',
    alignItems: 'start',
    textAlign: 'left',
  },
  articleCard: {
    padding: '3rem 2.5rem',
  },
  metaRow: {
    display: 'flex',
    gap: '0.8rem',
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    marginBottom: '1rem',
  },
  articleTitle: {
    fontSize: '2.4rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    lineHeight: '1.2',
    marginBottom: '1.5rem',
  },
  authorBadge: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  divider: {
    height: '1px',
    background: 'var(--border-cyber)',
    margin: '1.5rem 0 2rem 0',
  },
  articleContent: {
    color: 'var(--text-secondary)',
    lineHeight: '1.8',
    fontSize: '1.05rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  quote: {
    borderLeft: '3px solid var(--primary)',
    background: 'rgba(0, 255, 204, 0.02)',
    padding: '1rem 1.5rem',
    margin: '1rem 0',
    color: 'var(--text-primary)',
    borderRadius: '0 4px 4px 0',
  },
  codeBlock: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    background: '#070a14',
    border: '1px solid var(--border-cyber)',
    padding: '1.2rem',
    borderRadius: '6px',
    color: 'var(--primary)',
    overflowX: 'auto',
    lineHeight: '1.5',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  ctaCard: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  ctaTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  ctaText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
};

// Full detailed advisory content lookup
const articles: Record<string, ArticleData> = {
  'rise-of-zero-day-exploits': {
    title: 'The Rise of Zero-Day Exploits in Cloud Environments',
    published_at: 'June 18, 2026',
    author: 'Elena Rostova (OSCE)',
    read_time: '6 min read',
    summary: 'An analysis of advanced persistent threat (APT) vectors targeting Kubernetes API server endpoints and IAM metadata endpoints.',
    content: (
      <>
        <p>
          Cloud-native infrastructure has introduced complex network topographies that APT groups are actively exploiting. Recent monitoring logs indicate a spike in zero-day probes targeting exposed Kubernetes API server endpoints and IAM metadata services (specifically targeting Instance Metadata Service v1 - IMDSv1).
        </p>
        
        <h3>1. The Attack Vector</h3>
        <p>
          Adversaries utilize server-side request forgery (SSRF) vulnerabilities in frontend cloud applications to query internal endpoints. When an application runs on a machine using IMDSv1, requesting <code>http://169.254.169.254/latest/meta-data/iam/security-credentials/</code> yields active security tokens for the instance role.
        </p>
        <p>
          Once inside the network boundary, attackers pivot to the Kubernetes cluster daemon, running horizontal scans for token assets mounted inside service account pods.
        </p>

        <blockquote style={styles.quote}>
          <strong>Threat Intel:</strong> AP-3409 cluster scans indicate that over 40% of standard cloud configurations fail to restrict IMDS endpoints, exposing service role access keys to directory routing bypasses.
        </blockquote>

        <h3>2. Hardening Recommendations</h3>
        <p>
          Mitigation requires enforcing strict resource bounds and endpoint hardening:
        </p>
        <ul>
          <li><strong>Enforce IMDSv2:</strong> Restrict instance configurations to IMDSv2, requiring a session token header (<code>X-aws-ec2-metadata-token</code>) to query metadata attributes.</li>
          <li><strong>Kubernetes Network Policies:</strong> Implement default-deny ingress and egress policies to prevent service pods from routing directly to internal control planes or loopback IP blocks.</li>
          <li><strong>Restrict IAM Privilege:</strong> Enforce the Principle of Least Privilege across service role credentials, blocking global cloud administration scopes.</li>
        </ul>
      </>
    )
  },
  'hardening-nextjs-applications': {
    title: 'Hardening Next.js Applications: CSP and HTTP Header Defenses',
    published_at: 'June 10, 2026',
    author: 'Marcus Vance (OSCP)',
    read_time: '8 min read',
    summary: 'Protect your web assets from Cross-Site Scripting (XSS) and clickjacking using Strict Content-Security-Policy headers and nonce mappings.',
    content: (
      <>
        <p>
          Modern JavaScript frameworks like Next.js enable high-performance applications, but also open pathways to XSS and scripting attacks if server headers are left unconfigured. In this advisory, we outline configurations to set up strict Content-Security-Policies (CSP) and security headers.
        </p>

        <h3>1. Implementing Content-Security-Policy (CSP)</h3>
        <p>
          A strict CSP restricts the sources from which scripts, style sheets, and frame embeds can execute. By utilizing cryptographically secure nonces (number used once) or SHA-hashes, developers can prevent inline script injections.
        </p>
        <p>
          In Next.js, configure a middleware to inject secure nonces in header requests:
        </p>
        <pre style={styles.codeBlock}>
{`// middleware.ts snippet
import { NextResponse } from 'next/server';

export function middleware(request: Request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}';
    style-src 'self' 'unsafe-inline';
    object-src 'none';
    base-uri 'self';
  \`;
  
  const response = NextResponse.next();
  response.headers.set('Content-Security-Policy', cspHeader.replace(/\\s{2,}/g, ' '));
  return response;
}`}
        </pre>

        <h3>2. Essential Security Headers</h3>
        <p>
          Ensure your <code>next.config.ts</code> injects standard web security attributes:
        </p>
        <ul>
          <li><strong>X-Content-Type-Options:</strong> Prevent browsers from sniffing MIME types, mitigating drive-by download risks (set to <code>nosniff</code>).</li>
          <li><strong>Referrer-Policy:</strong> Control referrer payload details sent during link clicks (set to <code>strict-origin-when-cross-origin</code>).</li>
          <li><strong>X-Frame-Options:</strong> Restrict frame encapsulation, preventing clickjacking attempts (set to <code>DENY</code>).</li>
        </ul>
      </>
    )
  },
  'understanding-raas-threats': {
    title: 'Ransomware-as-a-Service: The Evolution of Double Extortion',
    published_at: 'May 29, 2026',
    author: 'Devon Shaw (CISA)',
    read_time: '5 min read',
    summary: 'How modern ransomware cartels deploy affiliate structures and exfiltrate AD directories before triggering lock algorithms.',
    content: (
      <>
        <p>
          Ransomware operations have evolved from simple cryptor attachments to multi-million dollar corporate affiliate structures. Ransomware-as-a-Service (RaaS) models let specialized groups build malware binaries, while independent affiliates carry out the breaches.
        </p>

        <h3>1. The Mechanics of Double Extortion</h3>
        <p>
          Adversaries no longer just encrypt target files. They utilize a technique called <strong>Double Extortion</strong>:
        </p>
        <ol>
          <li><strong>Exfiltration:</strong> Affiliates infiltrate networks via spearphishing or compromised VPN access and exfiltrate corporate intellectual property, directories, and financial files to cloud storage vaults.</li>
          <li><strong>Encryption:</strong> Once critical assets are copied, they launch lock-scripts across active server endpoints.</li>
          <li><strong>Leverage:</strong> They threaten to publish the confidential files on public leak sites if the ransom is not paid, bypassing the safeguard of backups.</li>
        </ol>

        <blockquote style={styles.quote}>
          <strong>Case Study:</strong> Recent RaaS variants have begun employing Triple Extortion tactics, contacting target clients and investors directly to pressure target leadership into resolving the demand.
        </blockquote>

        <h3>2. Detection & Countermeasures</h3>
        <p>
          RaaS attacks can be interrupted in the initial staging phases:
        </p>
        <ul>
          <li><strong>Monitor Exfiltration Baselines:</strong> Keep logs of outlier outbound network traffic, blocking unauthorized SFTP/WebDAV endpoints.</li>
          <li><strong>MFA Enforcement:</strong> Enforce Multi-Factor Authentication across all corporate endpoints, specifically VPN access gateways.</li>
          <li><strong>Network Segmentation:</strong> Isolate critical database servers from the standard user directory workspace, blocking lateral pivots.</li>
        </ul>
      </>
    )
  }
};
