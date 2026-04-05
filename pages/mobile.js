export default function MobilePage() {
  function switchToDesktop() {
    // Set desktop cookie for 1 year
    document.cookie = 'desktop=true; path=/; max-age=31536000; samesite=lax';
    window.location.href = '/';
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>📱 MOBILE</div>
        <h1 style={styles.heading}>Mobile Version</h1>
        <p style={styles.sub}>
          You're on the mobile experience, optimised for smaller screens.
        </p>
        <button onClick={switchToDesktop} style={styles.btn}>
          Switch to Desktop
        </button>
        <p style={styles.tip}>
          Your preference will be saved. You can always switch back.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, sans-serif',
    padding: '20px',
  },
  card: {
    background: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '16px',
    padding: '40px 28px',
    maxWidth: '360px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(16,185,129,0.15)',
    border: '1px solid rgba(16,185,129,0.4)',
    color: '#34d399',
    borderRadius: '999px',
    padding: '6px 18px',
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '24px',
  },
  heading: {
    color: '#f1f5f9',
    fontSize: '2rem',
    fontWeight: '800',
    margin: '0 0 12px',
    letterSpacing: '-1px',
  },
  sub: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    lineHeight: '1.7',
    margin: '0 0 32px',
  },
  btn: {
    background: '#10b981',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    padding: '14px 32px',
    fontSize: '0.9rem',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
  },
  tip: {
    marginTop: '20px',
    fontSize: '0.78rem',
    color: '#475569',
    lineHeight: '1.7',
  },
};
