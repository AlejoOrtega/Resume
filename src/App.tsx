import { useEffect, useState } from 'react'
import { profile, baseSkills, techCategory, jobs, education, projects, type Job } from './data'
import { skillIcons } from './skillIcons'

const ICONS = {
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d={ICONS[name]} />
    </svg>
  )
}

// Skills = base skills plus every technology used in a project, so the two always stay in sync.
function buildSkills(): Record<string, string[]> {
  const result: Record<string, string[]> = {}
  for (const [cat, list] of Object.entries(baseSkills)) result[cat] = [...list]
  const known = new Set(Object.values(result).flat())
  for (const p of projects) {
    for (const t of p.tech) {
      if (known.has(t)) continue
      known.add(t)
      const cat = techCategory[t] ?? 'Other'
      ;(result[cat] ??= []).push(t)
    }
  }
  return result
}
const skills = buildSkills()

function SkillChip({ name }: { name: string }) {
  const icon = skillIcons[name]
  if (!icon) return <span className="chip">{name}</span>
  return (
    <span className="chip chip-brand" style={{ '--brand': icon.color } as React.CSSProperties}>
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg>
      {name}
    </span>
  )
}

function JobCard({ job }: { job: Job }) {
  const [open, setOpen] = useState(false)
  const collapsible = job.short !== undefined
  const showBullets = !collapsible || open
  return (
    <article className="card">
      <div className="row">
        <h4>{job.role} · {job.company}</h4>
        <span className="muted">{job.dates}</span>
      </div>
      <p className="muted">{job.place}</p>
      {collapsible && !open && <p>{job.short}</p>}
      {showBullets && job.bullets.length > 0 && <ul>{job.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
      {collapsible && job.bullets.length > 0 && (
        <button className="link-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          {open ? 'Show less' : 'Show more'}
        </button>
      )}
    </article>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  return (
    <>
      <nav className="nav">
        <span className="brand">{profile.tagline}</span>
        <div className="btns">
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /><span className="btn-label">LinkedIn</span></a>
          <a className="btn btn-outline" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /><span className="btn-label">GitHub</span></a>
        </div>
        <div className="links">
          <a href="#about">About</a>
          {projects.length > 0 && <a href="#projects">Projects</a>}
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <button onClick={() => setDark(d => !d)} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button>
        </div>
      </nav>
      <svg className="mountains" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path className="ridge ridge-back" d="M0 400V250L120 190L200 230L330 120L450 210L560 160L700 250L820 140L930 220L1060 100L1180 200L1300 150L1440 230V400Z" />
        <path className="ridge ridge-mid" d="M0 400V300L150 240L260 290L400 200L520 280L650 230L780 300L900 210L1030 290L1160 240L1300 300L1440 260V400Z" />
        <path className="ridge ridge-front" d="M0 400V340L130 300L240 335L380 280L500 330L640 300L760 345L900 295L1020 335L1150 305L1290 340L1440 310V400Z" />
      </svg>
      <div className="layout">
        <aside className="sidebar">
          <header className="identity">
            <img className="avatar" src={`${import.meta.env.BASE_URL}headshot.jpg`} alt="Portrait of Alejandro Ortega" width={160} height={160} />
            <div className="identity-text">
              <h1>{profile.name}</h1>
              <h2>{profile.title}</h2>
              <div className="chips tags">{profile.tags.map(t => <span className={`chip chip-${t.color}`} key={t.label}>{t.label}</span>)}</div>
            </div>
          </header>
          <div className="details">
            <section id="skills">
              <h3>Skills</h3>
              {Object.entries(skills).map(([k, v]) => (
                <div className="skill-group" key={k}>
                  <h4>{k}</h4>
                  <div className="chips">{v.map(s => <SkillChip name={s} key={s} />)}</div>
                </div>
              ))}
            </section>
            <section id="education">
              <h3>Education</h3>
              {education.map(e => (
                <div className="edu" key={e.school}>
                  <h4>{e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.school}</a> : e.school}</h4>
                  <p>{e.detail}</p>
                  <p className="muted">{e.dates}</p>
                </div>
              ))}
            </section>
          </div>
        </aside>
        <main className="content">
          <section id="about">
            <h3>About</h3>
            <p className="about">{profile.about}</p>
          </section>
          {projects.length > 0 && (
            <section id="projects">
              <h3>Projects</h3>
              {projects.map(p => (
                <article className="card project" key={p.name}>
                  {p.image && <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={`${p.name} screenshot`} loading="lazy" />}
                  <div className="row">
                    <div className="project-title">
                      <h4>{p.name}{p.subtitle && `: ${p.subtitle}`}</h4>
                      {p.links?.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
                    </div>
                    {p.dates && <span className="muted">{p.dates}</span>}
                  </div>
                  {p.role && <p className="muted">{p.role}</p>}
                  {p.description && <p>{p.description}</p>}
                  {p.bullets && <ul>{p.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
                  <div className="chips">{p.tech.map(t => <SkillChip name={t} key={t} />)}</div>
                </article>
              ))}
            </section>
          )}
          <section id="experience">
            <h3>Experience</h3>
            {jobs.map(j => <JobCard job={j} key={j.role + j.company + j.dates} />)}
          </section>
        </main>
      </div>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
