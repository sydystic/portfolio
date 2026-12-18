import { mono, serif, FooterNote } from './shared';

interface Project {
  title: string;
  description: string;
  year: string;
  link: string;
  status: string;
  stack: string;
}

const PROJECTS: Project[] = [
  {
    title: 'cloudpilot',
    description:
      'cloud workflow platform for people who shouldn\'t need a cloud certification. aws, azure and gcp automations on n8n, with templates, live execution tracking and encrypted credentials.',
    year: '2026',
    link: 'https://github.com/sydystic/CloudPilot',
    status: 'state-level paper winner',
    stack: 'node.js / express / supabase / n8n',
  },
  {
    title: 'flowbuilder',
    description:
      'describe an automation in plain english, get a working n8n workflow. gemini writes it, groq backs it up, and the json gets checked before anything deploys.',
    year: '2026',
    link: 'https://github.com/sydystic/Flowbuilder-ai',
    status: 'actively building',
    stack: 'react / express / supabase / n8n / gemini',
  },
  {
    title: 'markdrop',
    description:
      'turns pdfs, docx, pptx, xlsx and more into clean markdown for ai pipelines.',
    year: '2026',
    link: 'https://github.com/sydystic/Markdrop',
    status: 'live',
    stack: 'next.js / fastapi / markitdown',
  },
  {
    title: 'auditly',
    description:
      'audits a website for seo, performance, accessibility, ux and security, then writes the report you would actually read.',
    year: '2026',
    link: 'https://github.com/sydystic/Auditly',
    status: 'built',
    stack: 'typescript',
  },
  {
    title: 'resumecraft',
    description:
      'resume builder with ats scoring, live preview and pdf export.',
    year: '2026',
    link: 'https://github.com/sydystic/ResumeCraft',
    status: 'live',
    stack: 'typescript / firebase / google apis',
  },
  {
    title: 'studyfocus',
    description:
      'pomodoro, smart tasks, spotify, ai study breakdowns and streaks. for people who study in bursts.',
    year: '2026',
    link: 'https://github.com/sydystic/StudyFocus',
    status: 'prototype',
    stack: 'typescript / firebase / gemini',
  },
  {
    title: 'synctwin',
    description:
      'real-time 3d vehicle simulator. realtime rendering, motion and an interface that reacts to what the car is doing.',
    year: '2025',
    link: 'https://github.com/sydystic/SyncTwin',
    status: '1st rank, industrial hackathon',
    stack: 'three.js / react',
  },
];

const FOOTER_STATS = [
  { num: '7',  desc: 'projects' },
  { num: '1st', desc: 'hackathon rank' },
  { num: '∞',  desc: 'tabs open' },
];

const SOCIALS = [
  { name: 'linkedin', link: 'https://www.linkedin.com/in/siddhikurne/' },
  { name: 'github',   link: 'https://github.com/sydystic' },
];

const Projects = () => (
  <div>
    <h2 style={{
      fontFamily: serif,
      fontSize: 'clamp(24px, 6vw, 30px)',
      fontWeight: 400,
      fontStyle: 'italic',
      color: 'var(--ink)',
      marginBottom: 14,
      letterSpacing: '-0.4px',
    }}>
      selected work
    </h2>

    <p style={{
      fontFamily: mono,
      fontSize: 12,
      color: 'var(--ink2)',
      lineHeight: 1.9,
      marginBottom: 28,
      maxWidth: 580,
    }}>
      things i've built, roughly newest first. most have a repo you can poke at.
    </p>

    {/* socials */}
    <div style={{ display: 'flex', gap: 12, marginBottom: 'clamp(28px, 6vw, 42px)', flexWrap: 'wrap' }}>
      {SOCIALS.map((social) => (
        <a
          key={social.name}
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: mono,
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--ink3)',
            textDecoration: 'none',
            border: '0.5px solid var(--border2)',
            borderRadius: 4,
            padding: '8px 14px',
            minHeight: 36,
            display: 'inline-flex',
            alignItems: 'center',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.6'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
        >
          {social.name} ↗
        </a>
      ))}
    </div>

    <div>
      {PROJECTS.map((project, i) => (
        <div
          key={project.title}
          style={{
            padding: 'clamp(18px, 4vw, 24px) 0',
            borderTop: i === 0 ? `0.5px solid var(--border2)` : 'none',
            borderBottom: `0.5px solid var(--border2)`,
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 8,
          }}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: serif,
                fontSize: 19,
                fontStyle: 'italic',
                fontWeight: 400,
                color: 'var(--ink)',
                textDecoration: 'none',
                display: 'inline-block',
                transition: 'opacity 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.6'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              {project.title} ↗
            </a>

            <span style={{ fontFamily: mono, fontSize: 11, color: 'var(--ink3)' }}>
              {project.year}
            </span>
          </div>

          <p style={{
            fontFamily: mono,
            fontSize: 11,
            color: 'var(--ink2)',
            lineHeight: 1.9,
            marginBottom: 10,
            maxWidth: 540,
          }}>
            {project.description}
          </p>

          <div style={{ display: 'flex', gap: '6px 12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink3)', letterSpacing: '0.05em' }}>
              — {project.status}
            </span>
            <span style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink3)', opacity: 0.7 }}>
              {project.stack}
            </span>
          </div>
        </div>
      ))}
    </div>

    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: 'clamp(24px, 8vw, 52px)',
      marginTop: 'clamp(36px, 8vw, 54px)',
      flexWrap: 'wrap',
    }}>
      {FOOTER_STATS.map(({ num, desc }) => (
        <div key={desc} style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: serif,
            fontSize: 'clamp(20px, 5vw, 24px)',
            fontStyle: 'italic',
            color: 'var(--ink)',
            display: 'block',
            marginBottom: 4,
          }}>
            {num}
          </span>
          <span style={{ fontFamily: mono, fontSize: 10, color: 'var(--ink3)' }}>
            {desc}
          </span>
        </div>
      ))}
    </div>

    <FooterNote style={{ marginTop: 42 }}>
      currently focused on ai automation, rag agents, and agentic systems.
    </FooterNote>
  </div>
);

export default Projects;
