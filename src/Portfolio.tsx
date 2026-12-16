import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import HeroRobot from './HeroRobot'
import { projectCategories, projects } from './projects'
import Testimonials from './Testimonials'
import './portfolio.css'
import './portfolio-motion.css'
import './portfolio-brand.css'

const email = 'arghyadip.info@gmail.com'
const github = 'https://github.com/Arghyadevs'
const linkedin = 'https://www.linkedin.com/in/arghyadip-pakhira'
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`
const brandMark = asset('arghyadevs-mark.png')
const resume = asset('public/assets/Arghyadip_Pakhira_CV.pdf')

type Project = (typeof projects)[number]
type Filter = 'All work' | Project['category']
const filters = ['All work', ...projectCategories] as const

const commands = [
  { title: 'Selected work', detail: 'Browse all projects', target: '#projects' },
  { title: 'About & experience', detail: 'Background and technical tools', target: '#about' },
  { title: 'Testimonials', detail: 'Feedback from collaborators', target: '#testimonials' },
  { title: 'Writing', detail: 'Read the article archive', target: '/articles' },
  { title: 'Contact', detail: email, target: '#contact' },
  ...projects.map(project => ({
    title: project.title,
    detail: project.stack.join(' · '),
    target: project.id,
  })),
]

const experience = [
  ['2023–2027', 'Techno Main Salt Lake', 'B.Tech in Computer Science & Engineering'],
  ['2024–2025', 'GeeksforGeeks', 'Campus Lead · TMSL'],
  ['2024–2026', 'Geekonix', 'Sponsorship & event management'],
  ['2024', 'GirlScript Summer of Code', 'Open-source contributor'],
  ['2023–2024', 'Coding Ninjas', 'Ninja Leader · Developer mentoring'],
]

const tools = ['TypeScript', 'React', 'Next.js', 'Python', 'FastAPI', 'Flask', 'FAISS', 'Oracle PL/SQL', 'AWS', 'GitHub Actions']

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function ProjectArt({ project }: { project: Project }) {
  return (
    <div className="project-art" style={{ '--art': project.color } as CSSProperties} aria-hidden="true">
      <img
        className="project-emblem"
        src={asset(`project-emblems/${project.id}.webp`)}
        alt=""
        width="640"
        height="480"
        loading="lazy"
        decoding="async"
      />
      <span className="art-light" />
      <span className="art-corner art-corner-top" />
      <span className="art-corner art-corner-bottom" />
    </div>
  )
}

function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const frame = event.currentTarget
  const bounds = frame.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  frame.style.setProperty('--pointer-x', String(Math.min(1, Math.max(0, x))))
  frame.style.setProperty('--pointer-y', String(Math.min(1, Math.max(0, y))))
}

function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--pointer-x')
  event.currentTarget.style.removeProperty('--pointer-y')
}

function Hero() {
  const pointerArea = useRef<HTMLDivElement>(null)

  return (
    <div ref={pointerArea} className="hero-background" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-traces" aria-hidden="true"><i /><i /><i /></div>
      <section id="top" className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-intro">
          <p className="eyebrow"><span className="signal" /> Full-stack developer / Applied AI</p>
          <h1 id="hero-title"><span className="hero-name">Arghyadip</span>{' '}<span className="hero-surname">Pakhira<span className="hero-period">.</span></span></h1>
          <p className="hero-summary">I build web apps and AI systems, from semantic search to the tools people use to get things done.</p>
          <div className="hero-actions">
            <a className="primary-action" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="text-action" href={resume} target="_blank" rel="noreferrer">View résumé <Arrow diagonal /></a>
          </div>
        </div>

        <figure className="portrait">
          <div className="portrait-stage">
            <div className="portrait-frame">
              <img src={asset('Arghyadip_red.jpg')} alt="Arghyadip Pakhira smiling outdoors" width="768" height="1024" fetchPriority="high" />
              <span className="portrait-ring" aria-hidden="true" />
              <span className="portrait-scan" aria-hidden="true" />
              <span className="portrait-cross portrait-cross-top" aria-hidden="true">+</span>
              <span className="portrait-cross portrait-cross-bottom" aria-hidden="true">+</span>
            </div>
            <HeroRobot pointerArea={pointerArea} />
          </div>
          <figcaption><span>@arghyadevs</span><span>Kolkata, India</span></figcaption>
        </figure>
      </section>
    </div>
  )
}

function ProjectArchive({ openProject }: { openProject: (project: Project) => void }) {
  const [filter, setFilter] = useState<Filter>('All work')
  const grid = useRef<HTMLDivElement>(null)
  const visibleProjects = projects.filter(project => filter === 'All work' || project.category === filter)

  useEffect(() => {
    if (!grid.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('project-entered')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.18 })
    grid.current.querySelectorAll('.project-card:not(.project-entered)').forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [filter])

  return (
    <section id="projects" className="page-section page-width" aria-labelledby="work-title">
      <div className="brand-divider" aria-hidden="true">
        <span className="brand-divider-line" />
        <img src={brandMark} alt="" width="28" height="28" />
        <span className="brand-divider-line" />
      </div>
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow"><span className="section-mark" /> Project archive</p>
          <h2 id="work-title">Selected work<span>.</span></h2>
        </div>
        <div className="filters" aria-label="Filter projects" role="group">
          {filters.map(category => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status">{visibleProjects.length} projects shown</p>
      <div className="project-grid" data-featured={filter === 'All work'} ref={grid}>
        {visibleProjects.map(project => (
          <article key={project.id} className="project-card" data-benchmark={Boolean(project.benchmark)}>
            <ProjectArt project={project} />
            <div className="project-body">
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              {project.benchmark && <p className="project-result">{project.benchmark.result}</p>}
              <p className="project-stack">{project.stack.join(' / ')}</p>
              <button type="button" className="project-button" aria-label={`View ${project.title}`} onClick={() => openProject(project)} aria-haspopup="dialog">
                <Arrow diagonal />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="page-section page-width" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow"><span className="section-mark" /> Background</p>
        <h2 id="about-title">About me<span>.</span></h2>
      </div>
      <div className="about-grid">
        <div>
          <p className="about-intro">I study computer science at Techno Main Salt Lake and build across the web, machine learning, and data systems.</p>
          <p className="section-copy">I’m especially interested in how people find what they’re looking for, whether that means a film with the right mood or the right document in a creative workspace.</p>
          <div id="skills" className="stack-list" aria-label="Technologies">{tools.map(tool => <span key={tool}>{tool}</span>)}</div>
        </div>
        <div>
          <h3 className="eyebrow experience-heading">Experience & education</h3>
          <ol className="experience-list">
            {experience.map(([years, organization, role]) => (
              <li key={organization}>
                <span>{years}</span>
                <div><h4>{organization}</h4><p>{role}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Writing() {
  return (
    <section id="blog" className="page-section page-width" aria-labelledby="writing-title">
      <div className="section-heading">
        <p className="eyebrow"><span className="section-mark" /> Articles</p>
        <h2 id="writing-title">Writing<span>.</span></h2>
      </div>
      <div className="writing-list">
        <Link to="/ai-powered-applications">Building AI-powered applications <Arrow diagonal /></Link>
        <Link to="/SmartCitiesPage">Computer vision in smart cities <Arrow diagonal /></Link>
        <Link to="/articles">Browse the article archive <Arrow diagonal /></Link>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const isSending = useRef(false)

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSending.current) return
    const form = event.currentTarget
    isSending.current = true
    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: form.method,
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) {
        setStatus('failed')
        return
      }
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      isSending.current = false
    }
  }

  return (
    <footer className="contact page-width" id="contact">
      <div className="contact-grid">
        <div>
          <p className="eyebrow"><span className="signal" /> Contact</p>
          <h2>Let’s talk<span>.</span></h2>
          <a className="primary-action" href={`mailto:${email}`}>Email me <Arrow diagonal /></a>
        </div>
        <form className="contact-form" action="https://formspree.io/f/mzzgkowd" method="POST" onSubmit={sendMessage}>
          <label>Name <input name="name" autoComplete="name" required /></label>
          <label>Email <input name="email" type="email" autoComplete="email" required /></label>
          <label>Project type
            <select name="project_type" required defaultValue="">
              <option value="" disabled>Select a project type</option>
              {['Web Development', 'AI/ML Solution', 'UI/UX Design', 'Consultation', 'Open Source Collaboration', 'Other'].map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label>Message <textarea name="message" rows={3} required /></label>
          <div>
            <button type="submit" className="text-action" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <Arrow />
            </button>
            <span role="status">
              {status === 'sent' && 'Message sent.'}
              {status === 'failed' && 'Couldn’t send. Try again or email me directly.'}
            </span>
          </div>
        </form>
      </div>
      <div className="footer-line">
        <span className="footer-brand"><img src={brandMark} alt="" width="26" height="26" /> Arghyadip Pakhira</span>
        <div>
          <a href={github}>GitHub <Arrow diagonal /></a>
          <a href={linkedin}>LinkedIn <Arrow diagonal /></a>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const [project, setProject] = useState<Project | null>(null)
  const [query, setQuery] = useState('')
  const matchingCommands = commands.filter(command =>
    `${command.title} ${command.detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  function openProject(next: Project) {
    setProject(next)
    if (!dialog.current.open) dialog.current.showModal()
  }

  function openExplorer() {
    setProject(null)
    setQuery('')
    if (!dialog.current.open) dialog.current.showModal()
    window.requestAnimationFrame(() => search.current?.focus())
  }

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialog.current.open && document.activeElement === search.current) {
          dialog.current.close()
        } else {
          openExplorer()
        }
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  function runCommand(target: string) {
    const selected = projects.find(item => item.id === target)
    if (selected) {
      openProject(selected)
      dialog.current.querySelector<HTMLElement>('.dialog-close')?.focus()
      return
    }
    dialog.current.close()
    if (target.startsWith('#')) {
      window.location.hash = target
      document.getElementById(target.slice(1))?.scrollIntoView()
    } else {
      navigate(target)
    }
  }

  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && matchingCommands.length) {
      event.preventDefault()
      runCommand(matchingCommands[0].target)
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      dialog.current.querySelector<HTMLElement>('.command-list button')?.focus()
    }
  }

  function handleCommandKey(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (index < 0) return
    event.preventDefault()
    if (event.key === 'ArrowUp' && index === 0) {
      search.current?.focus()
      return
    }
    buttons[index + (event.key === 'ArrowDown' ? 1 : -1)]?.focus()
  }

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="scroll-progress" aria-hidden="true" />
        <div className="page-width header-inner">
          <a className="wordmark" href="#top">
            <span className="wordmark-icon"><img src={brandMark} alt="" width="34" height="34" /></span>
            arghyadevs
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#blog">Writing</a>
          </nav>
          <div className="header-actions">
            <button className="explorer-button" type="button" aria-haspopup="dialog" aria-label="Open project and page search" aria-keyshortcuts="Control+k Meta+k" onClick={openExplorer}>
              <span aria-hidden="true">⌘</span><span> Explore</span><kbd>K</kbd>
            </button>
            <a href="#contact" className="header-contact">Contact <Arrow diagonal /></a>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ProjectArchive openProject={openProject} />
        <About />
        <Testimonials />
        <Writing />
      </main>
      <Contact />

      <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="dialog-title" onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
        <div className="dialog-panel">
          <button type="button" className="dialog-close" aria-label="Close dialog" onClick={() => dialog.current.close()}>×</button>
          {project ? (
            <>
              <ProjectArt project={project} />
              <div className="dialog-content">
                <p className="eyebrow">{project.category}</p>
                <h2 id="dialog-title">{project.title}</h2>
                <p>{project.detail}</p>
                {project.benchmark && (
                  <div className="dialog-benchmark">
                    <h3>Benchmark</h3>
                    <p>{project.benchmark.context}</p>
                  </div>
                )}
                <div className="stack-list">{project.stack.map(tool => <span key={tool}>{tool}</span>)}</div>
                <div className="dialog-actions">
                  {project.repository && <a className="primary-action" href={project.repository} target="_blank" rel="noreferrer">View code <Arrow diagonal /></a>}
                  {project.demo && <a className="text-action" href={project.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal /></a>}
                </div>
              </div>
            </>
          ) : (
            <div className="dialog-content command-panel">
              <h2 id="dialog-title">Explore</h2>
              <label className="visually-hidden" htmlFor="command-search">Search projects and pages</label>
              <input id="command-search" ref={search} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={handleSearchKey} placeholder="Search projects, tools, or pages" />
              <ul className="command-list" onKeyDown={handleCommandKey}>
                {matchingCommands.map(command => (
                  <li key={command.target}>
                    <button type="button" onClick={() => runCommand(command.target)}>
                      <span>{command.title}<small>{command.detail}</small></span><Arrow />
                    </button>
                  </li>
                ))}
              </ul>
              {matchingCommands.length === 0 && <p role="status">No matching projects or pages.</p>}
            </div>
          )}
        </div>
      </dialog>
    </div>
  )
}
