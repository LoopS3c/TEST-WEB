import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CyberBackground from "@/components/CyberBackground";

export const metadata: Metadata = {
  title: "ASG Threat Intelligence | Premium Cyber Security",
  description: "Enterprise-grade penetration testing, real-time threat hunting, compliance auditing, and secure client-analyst operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: '100%' }} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var theme = savedTheme || systemTheme;
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  console.error(e);
                }
              })();
            `
          }}
        />
      </head>
      <body className="antialiased" style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-deep)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
        position: 'relative',
        margin: 0,
      }}>
        <CyberBackground />
        <Navbar />
        <main style={{ flex: '1 0 auto', width: '100%' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
