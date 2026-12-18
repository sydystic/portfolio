import { mono, serif, FooterNote, StatGrid } from './shared';

interface Thought {
  content: string;
  date: string;
  mood: string;
}

const THOUGHTS: Thought[] = [
  {
    content: 'most things work out eventually, even if it doesn\'t feel like it at the time.',
    date: 'jan 2026',
    mood: 'life',
  },
  {
    content: 'not a morning person. peak productivity between 12pm and 6pm.',
    date: 'dec 2025',
    mood: 'daily',
  },
  {
    content: 'ai is a life saver.',
    date: 'aug 2025',
    mood: 'useful',
  },
];

const ThoughtItem = ({ thought, index }: { thought: Thought; index: number }) => (
  <div
    className="thought-row"
    style={{
      borderTop: index === 0 ? `0.5px solid var(--border2)` : 'none',
      borderBottom: `0.5px solid var(--border2)`,
    }}
  >
    <span style={{
      fontFamily: mono,
      fontSize: 10,
      color: 'var(--ink3)',
      letterSpacing: '0.06em',
      paddingTop: 2,
    }}>
      {String(index + 1).padStart(2, '0')}
    </span>

    <div>
      <p style={{
        fontFamily: mono,
        fontSize: 12,
        color: 'var(--ink)',
        lineHeight: 1.9,
        marginBottom: 10,
      }}>
        {thought.content}
      </p>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink3)' }}>
          {thought.date}
        </span>
        <span style={{ color: 'var(--border2)', fontSize: 10 }}>·</span>
        <span style={{
          fontFamily: mono,
          fontSize: 10,
          padding: '2px 8px',
          border: `0.5px solid var(--border2)`,
          borderRadius: 20,
          color: 'var(--ink3)',
        }}>
          {thought.mood}
        </span>
      </div>
    </div>
  </div>
);

const Thoughts = () => (
  <div>
    <h2 style={{
      fontFamily: serif,
      fontSize: 'clamp(24px, 6vw, 28px)',
      fontWeight: 400,
      fontStyle: 'italic',
      color: 'var(--ink)',
      marginBottom: 14,
      letterSpacing: '-0.3px',
    }}>
      brain dumps
    </h2>

    <p style={{
      fontFamily: mono,
      fontSize: 12,
      color: 'var(--ink2)',
      lineHeight: 1.9,
      marginBottom: 'clamp(24px, 6vw, 36px)',
    }}>
      thoughts that felt important enough to write down. mostly just me oversharing at this point.
    </p>

    <div>
      {THOUGHTS.map((thought, i) => (
        <ThoughtItem key={i} thought={thought} index={i} />
      ))}
    </div>

    <StatGrid
      stats={[
        { num: `${THOUGHTS.length}`, desc: 'written down' },
        { num: '∞', desc: 'still in my head' },
        { num: '3am', desc: 'peak clarity time' },
      ]}
      style={{ margin: '40px 0 0' }}
    />

    <FooterNote style={{ marginTop: 32 }}>
      suppressing emotions led to memory loss, so half of the thoughts are dumped in my brain.
    </FooterNote>
  </div>
);

export default Thoughts;
