import { CSSProperties, useEffect, useState } from 'react';
import { mono, serif, Divider, SectionLabel, FooterNote, StatGrid } from './shared';

const RESUME = '/Siddhi_Kurne_Resume.pdf';

const LINKS = [
  { label: 'email',    href: 'mailto:siddhi.s.kurne@gmail.com', display: 'siddhi.s.kurne@gmail.com' },
  { label: 'dev mail', href: 'mailto:sydystic.dev@gmail.com',   display: 'sydystic.dev@gmail.com' },
  { label: 'github',   href: 'https://github.com/sydystic',     display: 'github.com/sydystic' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/siddhikurne/', display: 'linkedin.com/in/siddhikurne' },
];

const NOW = ['rag agents', 'voice bots', 'n8n workflows', 'something that broke an hour ago'];

const WINS = [
  { k: '1st rank',  v: 'industrial hackathon 2025. built synctwin, a real-time 3d vehicle simulator.' },
  { k: 'winner',    v: 'msbte state-level paper presentation, with cloudpilot.' },
];

const WORK = [
  { when: '2025–26', v: 'frontend dev at pristine pads. react + three.js, animated 3d product pages.' },
  { when: '2025',    v: 'beta tester at yoliday. broke things on purpose, wrote it down.' },
  { when: '2024',    v: 'web dev intern at varlyq. react quiz app, remote team, lots of git.' },
];

const STATS = [
  { num: '7',     desc: 'projects below' },
  { num: '1st',   desc: 'hackathon rank' },
  { num: 'state', desc: 'paper winner' },
];

const label: CSSProperties = { fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', color: 'var(--ink3)', textTransform: 'uppercase' };
const body: CSSProperties = { fontFamily: mono, fontSize: 12, color: 'var(--ink2)', lineHeight: 1.9 };

const Now = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % NOW.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <p style={{ ...body, marginBottom: 24, overflowWrap: 'break-word' }}>
      <span style={{ color: 'var(--ink3)' }}>right now &gt; </span>
      <span style={{ color: 'var(--ink)' }}>{NOW[i]}</span>
      <span className="sidcaret" style={{ animation: 'sidblink 1s step-end infinite', marginLeft: 2 }}>_</span>
    </p>
  );
};

const Home = () => (
  <div>
    <h1 style={{
      fontFamily: serif,
      fontSize: 'clamp(28px, 7.5vw, 40px)',
      fontWeight: 400,
      fontStyle: 'italic',
      color: 'var(--ink)',
      lineHeight: 1.15,
      marginBottom: 'clamp(14px, 3vw, 20px)',
      letterSpacing: '-0.8px',
    }}>
      i build ai systems<br />and automate things.
    </h1>

    <p style={{ ...body, marginBottom: 18, maxWidth: 500 }}>
      engineering student in mumbai. mostly connecting llms to real workflows, then finding out what breaks.
    </p>

    <Now />

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
      {[
        { text: '● probably online', accent: '#3d9e6a' },
        { text: 'open to internships', accent: null },
        { text: 'open to freelance', accent: null },
      ].map(({ text, accent }) => (
        <span key={text} style={{ fontFamily: mono, fontSize: 11, padding: '4px 12px', border: '0.5px solid var(--border2)', borderRadius: 20, color: accent ?? 'var(--ink2)', background: 'var(--surface2)' }}>
          {text}
        </span>
      ))}
    </div>

    <a
      href={RESUME}
      download="Siddhi_Kurne_Resume.pdf"
      style={{ display: 'inline-block', fontFamily: mono, fontSize: 11, letterSpacing: '0.04em', textDecoration: 'none', color: 'var(--surface)', background: 'var(--ink)', padding: '10px 18px', borderRadius: 6, transition: 'opacity 0.15s' }}
      onMouseEnter={e => { e.currentTarget.style.opacity = '0.75'; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
    >
      download resume ↓
    </a>

    <Divider style={{ margin: '36px 0 24px' }} />
    <SectionLabel>the actual info</SectionLabel>
    <div className="info-list" style={{ marginBottom: 8 }}>
      {LINKS.map(({ label: l, href, display }) => (
        <div key={l} className="info-row">
          <span style={label}>{l}</span>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            style={{
              fontFamily: mono,
              fontSize: 12,
              color: 'var(--ink)',
              textDecoration: 'none',
              borderBottom: '0.5px solid var(--border2)',
              paddingBottom: 1,
              justifySelf: 'start',
              overflowWrap: 'anywhere',
            }}
          >
            {display}
          </a>
        </div>
      ))}
    </div>

    <Divider />
    <SectionLabel>quietly proud of</SectionLabel>
    <div className="info-list">
      {WINS.map(w => (
        <div key={w.k} className="info-row">
          <span style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 15, color: 'var(--ink)' }}>{w.k}</span>
          <span style={body}>{w.v}</span>
        </div>
      ))}
    </div>

    <Divider />
    <SectionLabel>where i've been working</SectionLabel>
    <div className="info-list">
      {WORK.map(w => (
        <div key={w.when} className="info-row">
          <span style={label}>{w.when}</span>
          <span style={body}>{w.v}</span>
        </div>
      ))}
    </div>

    <StatGrid stats={STATS} style={{ margin: '36px 0 0' }} />

    <FooterNote>based in mumbai. usually working on something.</FooterNote>
  </div>
);

export default Home;
