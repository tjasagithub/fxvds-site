import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '120px 24px' }}>
        <h1 style={{ fontSize: 40, margin: 0 }}>Page not found</h1>
        <p style={{ color: '#6E6E73' }}>This page does not exist.</p>
        <Link href="/" style={{ color: '#0E6B4F' }}>Go to fxvds.com ›</Link>
      </body>
    </html>
  );
}
