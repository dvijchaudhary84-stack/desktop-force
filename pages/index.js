export default function DesktopPage() {
  function switchToMobile() {
    // Clear the desktop cookie
    document.cookie = 'desktop=; path=/; max-age=0';
    window.location.href = '/mobile';
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>🖥️ DESKTOP</div>
        <h1 style={styles.heading}>Desktop Version</h1>
        <p style={styles.sub}>
          You're viewing the full desktop experience.
        </p>
        <button onClick={switchToMobile} style={styles.btn}>
          Switch to Mobile
        </button>
        <p style={styles.tip}>
          Tip: Add <code style={styles.code}>?desktop=1</code> to any URL
          to force desktop mode on any device.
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
    padding: '48px 40px',
    maxWidth: '480px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(99,102,241,0.15)',
    border: '1px solid rgba(99,102,241,0.4)',
    color: '#818cf8',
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
    fontSize: '2.4rem',
    fontWeight: '800',
    margin: '0 0 12px',
    letterSpacing: '-1px',
  },
  sub: {
    color: '#94a3b8',
    fontSize: '0.95rem',
    lineHeight: '1.7',
    margin: '0 0 32px',
  },
  btn: {
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    padding: '14px 32px',
    fontSize: '0.9rem',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    transition: 'background 0.2s',
  },
  tip: {
    marginTop: '24px',
    fontSize: '0.78rem',
    color: '#475569',
    lineHeight: '1.7',
  },
  code: {
    background: '#0f172a',
    padding: '2px 6px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    fontSize: '0.8rem',
    color: '#7dd3fc',
  },
};
