import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Thoughts from './pages/Thoughts';

type Page = 'home' | 'projects' | 'thoughts';

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: 'home', label: 'home' },
  { id: 'projects', label: 'projects' },
  { id: 'thoughts', label: 'thoughts' },
];

const App = () => {
  const [page, setPage] = useState<Page>('home');
  const [visible, setVisible] = useState(true);

  const navigate = (next: Page) => {
    if (next === page) return;
    setVisible(false);
    setTimeout(() => {
      setPage(next);
      setVisible(true);
    }, 120);
  };

  return (
    <div className="portfolio-shell">
      {/* ── Nav ── */}
      <nav className="nav-bar" aria-label="Primary">
        <div className="nav-brand">
          <NameTag />
        </div>

        <div className="nav-tabs" role="tablist">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={page === item.id}
              className="nav-tab"
              onClick={() => navigate(item.id)}
              style={{
                background: page === item.id ? 'var(--surface2)' : 'transparent',
                border: `0.5px solid ${page === item.id ? 'var(--border2)' : 'transparent'}`,
                borderRadius: i === 0
                  ? '6px 0 0 6px'
                  : i === NAV_ITEMS.length - 1
                  ? '0 6px 6px 0'
                  : 0,
                color: page === item.id ? 'var(--ink)' : 'var(--ink2)',
              }}
              onMouseEnter={e => {
                if (page !== item.id) {
                  e.currentTarget.style.color = 'var(--ink)';
                  e.currentTarget.style.background = 'var(--surface2)';
                }
              }}
              onMouseLeave={e => {
                if (page !== item.id) {
                  e.currentTarget.style.color = 'var(--ink2)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href="/Siddhi_Kurne_Resume.pdf"
          download="Siddhi_Kurne_Resume.pdf"
          className="nav-resume"
        >
          resume ↓
        </a>
      </nav>

      {/* ── Page ── */}
      <main
        className="portfolio-main"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(6px)',
          transition: 'opacity 0.15s ease, transform 0.15s ease',
        }}
      >
        {page === 'home'     && <Home />}
        {page === 'projects' && <Projects />}
        {page === 'thoughts' && <Thoughts />}
      </main>
    </div>
  );
};

/* ── Animated name in nav ── */
const NameTag = () => {
  const full = 'sid kurne';
  const [display, setDisplay] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setDisplay(full.slice(0, i));
      if (i >= full.length) { clearInterval(t); setDone(true); }
    }, 80);
    return () => clearInterval(t);
  }, []);

  return (
    <span style={{
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 19,
      fontWeight: 400,
      color: 'var(--ink)',
      letterSpacing: '-0.3px',
      whiteSpace: 'nowrap',
    }}>
      {display}
      {!done && (
        <span className="sidcaret" style={{ animation: 'blink 1s step-end infinite', display: 'inline-block' }}>
          _
        </span>
      )}
    </span>
  );
};

export default App;
