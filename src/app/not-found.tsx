import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#fafafa',
      color: '#262626',
      padding: '20px',
      textAlign: 'center',
    }}>
      <svg width="96" height="96" fill="currentColor" viewBox="0 0 24 24" style={{ marginBottom: '24px', opacity: 0.3 }}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
      </svg>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '12px' }}>
        Page Not Found
      </h1>
      <p style={{ color: '#8e8e8e', marginBottom: '32px', fontSize: '16px' }}>
        Sorry, this page isn't available.
      </p>
      <Link 
        href="/"
        style={{
          background: '#0095f6',
          color: '#fff',
          border: 'none',
          padding: '12px 32px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 600,
          textDecoration: 'none',
          display: 'inline-block',
        }}
      >
        Go back to Stories
      </Link>
    </div>
  );
}