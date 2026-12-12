import { useEffect, useState } from 'react'
import { profile, skills, jobs, education, projects } from './data'

export default function App() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  return (
    <>
      <nav className="nav">
        <span className="brand">{profile.name}</span>
        <div className="links">
          <a href="#experience">Experience</a>{projects.length > 0 && <a href="#projects">Projects</a>}<a href="#skills">Skills</a><a href="#education">Education</a>
          <button onClick={() => setDark(d => !d)} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button>
        </div>
      </nav>
      <header className="hero">
        <div className="hero-top">
          <img className="avatar" src={`${import.meta.env.BASE_URL}headshot.jpg`} alt="Portrait of Alejandro Ortega" width={160} height={160} />
          <div>
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <h2>{profile.title}</h2>
          </div>
        </div>
        <div className="chips tags">{profile.tags.map(t => <span className="chip" key={t}>{t}</span>)}</div>
        <p className="summary">{profile.summary}</p>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </header>
      <main>
        <section id="experience">
          <h3>Experience</h3>
          {jobs.map(j => (
            <article className="card" key={j.role + j.dates}>
              <div className="row"><h4>{j.role} · {j.company}</h4><span className="muted">{j.dates}</span></div>
              <p className="muted">{j.place}</p>
              <ul>{j.bullets.map(b => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </section>
        {projects.length > 0 && (
          <section id="projects">
            <h3>Projects</h3>
            <div className="grid">
              {projects.map(p => (
                <article className="card project" key={p.name}>
                  {p.image && <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={`${p.name} screenshot`} loading="lazy" />}
                  <h4>{p.name}</h4>
                  <p>{p.description}</p>
                  <div className="chips">{p.tech.map(t => <span className="chip" key={t}>{t}</span>)}</div>
                  {p.links && (
                    <p className="project-links">
                      {p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
        <section id="skills">
          <h3>Skills</h3>
          <div className="grid">
            {Object.entries(skills).map(([k, v]) => (
              <div className="card" key={k}><h4>{k}</h4>
                <div className="chips">{v.map(s => <span className="chip" key={s}>{s}</span>)}</div></div>
            ))}
          </div>
        </section>
        <section id="education">
          <h3>Education</h3>
          {education.map(e => (
            <article className="card" key={e.school}>
              <div className="row"><h4>{e.school}</h4><span className="muted">{e.dates}</span></div>
              <p>{e.detail}</p>
            </article>
          ))}
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
