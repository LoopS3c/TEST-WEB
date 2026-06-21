'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  published_at: string;
  author: string;
  read_time: string;
}

const mockPosts: BlogPost[] = [
  {
    title: 'The Rise of Zero-Day Exploits in Cloud Environments',
    slug: 'rise-of-zero-day-exploits',
    summary: 'An analysis of advanced persistent threat (APT) vectors targeting Kubernetes API server endpoints and IAM metadata endpoints.',
    published_at: '2026-06-18',
    author: 'Elena Rostova (OSCE)',
    read_time: '6 min read'
  },
  {
    title: 'Hardening Next.js Applications: CSP and HTTP Header Defenses',
    slug: 'hardening-nextjs-applications',
    summary: 'Protect your web assets from Cross-Site Scripting (XSS) and clickjacking using Strict Content-Security-Policy headers and nonce mappings.',
    published_at: '2026-06-10',
    author: 'Marcus Vance (OSCP)',
    read_time: '8 min read'
  },
  {
    title: 'Ransomware-as-a-Service: The Evolution of Double Extortion',
    slug: 'understanding-raas-threats',
    summary: 'How modern ransomware cartels deploy affiliate structures and exfiltrate AD directories before triggering lock algorithms.',
    published_at: '2026-05-29',
    author: 'Devon Shaw (CISA)',
    read_time: '5 min read'
  }
];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      if (!isSupabaseConfigured) {
        setPosts(mockPosts);
        setIsLoading(false);
      } else {
        try {
          const { data, error } = await supabase!
            .from('blog_posts')
            .select('title, slug, summary, published_at, author, read_time')
            .order('published_at', { ascending: false });

          if (error) throw error;
          
          if (data && data.length > 0) {
            setPosts(data);
          } else {
            // Seed database mock posts if database is empty for client visual layout convenience
            setPosts(mockPosts);
          }
        } catch (err) {
          console.error('Error loading blog posts from Supabase:', err);
          setPosts(mockPosts);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchPosts();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <section style={styles.header}>
          <div style={styles.tag}>THREAT INTELLIGENCE FEED</div>
          <h1 style={styles.title}>Security Advisories & Research</h1>
          <div style={styles.divider} />
          <p style={styles.subtitle}>
            In-depth security analysis, threat mitigation techniques, compliance guidelines, and code defense advisories published by ASG analysts.
          </p>
        </section>

        {/* Blog Feed Grid */}
        <section style={styles.feedSection}>
          {isLoading ? (
            <div style={styles.loading}>Connecting to secure feed...</div>
          ) : (
            <div style={styles.feedGrid}>
              {posts.map((post, index) => (
                <article key={index} className="cyber-card" style={styles.postCard}>
                  <div style={styles.postMetaRow}>
                    <span style={styles.postDate}>{post.published_at}</span>
                    <span style={styles.postDot}>•</span>
                    <span style={styles.postRead}>{post.read_time}</span>
                  </div>
                  
                  <h2 style={styles.postTitle}>
                    <Link href={`/blog/${post.slug}`} style={styles.titleLink}>
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p style={styles.postSummary}>{post.summary}</p>
                  
                  <div style={styles.postFooter}>
                    <div style={styles.authorBox}>
                      <span className="cyber-pulse-node" style={{ marginRight: '6px' }} />
                      <span style={styles.authorName}>{post.author}</span>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`} style={styles.readMore}>
                      READ ADVISORY // →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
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
  header: {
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
  feedSection: {
    width: '100%',
  },
  loading: {
    fontSize: '0.95rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    textAlign: 'center',
    padding: '4rem 0',
  },
  feedGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    maxWidth: '850px',
    margin: '0 auto',
  },
  postCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    padding: '2.5rem',
    textAlign: 'left',
  },
  postMetaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  postDate: {
    letterSpacing: '0.05em',
  },
  postDot: {
    color: 'var(--primary)',
  },
  postRead: {
    letterSpacing: '0.05em',
  },
  postTitle: {
    fontSize: '1.6rem',
    fontWeight: 700,
    lineHeight: '1.3',
  },
  titleLink: {
    color: 'var(--text-primary)',
    transition: 'color 0.2s ease',
  },
  postSummary: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  postFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '1.2rem',
    marginTop: '0.5rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  authorBox: {
    display: 'flex',
    alignItems: 'center',
  },
  authorName: {
    fontSize: '0.85rem',
    color: 'var(--text-primary)',
    fontWeight: 600,
  },
  readMore: {
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--primary)',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
  },
};
