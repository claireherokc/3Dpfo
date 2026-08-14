import { useEffect, useMemo, useRef, useState } from 'react'

const BASE_PATH = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '')
const assetUrl = (file) => `${import.meta.env.BASE_URL}assets/${file}`
const routeHref = (to) => `${BASE_PATH}${to}` || '/'
const currentRoute = () => {
  const pathname = window.location.pathname || '/'
  if (!BASE_PATH) return pathname
  if (pathname === BASE_PATH) return '/'
  if (pathname.startsWith(`${BASE_PATH}/`)) return pathname.slice(BASE_PATH.length) || '/'
  return '/'
}

const projects = [
  {
    id: 1, slug: 'kinetic-youth', label: 'ui design', category: 'Visual', title: 'Kinetic Youth', date: '2 / 06', year: '2026',
    angle: -17, x: -2.55, closedX: -2.5, y: -2, z: 16, accent: '#ff5ca8',
    services: ['Art direction', 'AI image', 'Brand world'],
    blurb: 'A bright identity system that turns youth culture into a kinetic, character-led visual language.',
    challenge: 'Build a flexible identity that could feel energetic across editorial, social and motion without losing its recognisable point of view.',
    approach: 'We combined playful character direction, compressed typography and a hot-pink graphic system. Every frame was designed to feel caught mid-movement.',
    outcome: 'A modular launch world with a distinct image language, campaign toolkit and social-first motion rules.',
  },
  {
    id: 2, slug: 'limitless', label: 'visual', category: 'Brand', title: 'Limitless', date: '4 / 12', year: '2026',
    angle: -10, x: -1.52, closedX: -1.5, y: -18, z: 30, accent: '#b8ef38',
    services: ['Identity', 'Campaign', '3D character'],
    blurb: 'An optimistic campaign identity built around movement, openness and a bold electric-green palette.',
    challenge: 'Create a youthful campaign system that could scale from a single expressive image to a full seasonal content programme.',
    approach: 'We treated the frame as a playground, pairing confident type with tactile 3D characters and graphic crops that always push beyond the edge.',
    outcome: 'A high-energy system with reusable campaign templates, character poses and an instantly recognisable colour signature.',
  },
  {
    id: 3, slug: 'jump-action', label: 'motion', category: 'Motion', title: 'Jump Action', date: '5 / 18', year: '2026',
    angle: -3, x: -.52, closedX: -.5, y: -28, z: 46, accent: '#43bdf4',
    services: ['Motion direction', '3D', 'Social toolkit'],
    blurb: 'A motion-first visual story where oversized gestures and playful characters turn every transition into an event.',
    challenge: 'Translate the physical joy of dance into a compact digital campaign that still reads clearly on small screens.',
    approach: 'We choreographed camera moves around a simple jump rhythm, then built flexible key poses and typographic beats for fast social edits.',
    outcome: 'A reusable motion kit spanning hero films, loops, stickers and short-form campaign modules.',
  },
  {
    id: 4, slug: 'design-portfolio', label: 'portfolio', category: 'Digital', title: 'Design Portfolio', date: '7 / 29', year: '2026',
    angle: 4, x: .52, closedX: .5, y: -28, z: 54, accent: '#6b42d8',
    services: ['Web design', 'Creative code', 'Interaction'],
    blurb: 'A compact digital portfolio that makes browsing feel like opening a playful, dimensional archive.',
    challenge: 'Present a wide range of visual work without turning the experience into a conventional grid of thumbnails.',
    approach: 'We organised the archive as tactile layers, using depth, responsive motion and crisp editorial typography to reward exploration.',
    outcome: 'A memorable portfolio experience with an intuitive content structure and a flexible foundation for future work.',
  },
  {
    id: 5, slug: 'puploop', label: 'character', category: 'AI Lab', title: 'Puploop', date: '8 / 16', year: '2026',
    angle: 11, x: 1.53, closedX: 1.5, y: -18, z: 30, accent: '#d8ff21',
    services: ['Character design', 'AI workflow', 'World building'],
    blurb: 'A curious character universe exploring how AI-assisted making can still feel warm, imperfect and deeply human.',
    challenge: 'Develop a family of characters that could remain consistent while moving across different AI image and animation workflows.',
    approach: 'We created a visual grammar for silhouette, material, expression and lighting, then tested it through a library of playful scenarios.',
    outcome: 'A repeatable character pipeline and a growing cast ready for campaigns, stories and interactive experiences.',
  },
  {
    id: 6, slug: 'rhythm-shift', label: 'dance', category: 'Motion', title: 'Rhythm Shift', date: '9 / 24', year: '2026',
    angle: 18, x: 2.55, closedX: 2.5, y: -2, z: 16, accent: '#ff5a35',
    services: ['Campaign', 'Motion identity', 'Art direction'],
    blurb: 'A saturated movement campaign where fabric, colour and choreography collide in one continuous visual beat.',
    challenge: 'Create a performance identity that feels spontaneous but remains structured enough for a multi-format campaign rollout.',
    approach: 'We used strong colour blocking, close crops and a rhythm-led edit system to turn every pose into a graphic composition.',
    outcome: 'A bold campaign package spanning key visuals, motion loops, launch edits and behind-the-scenes content.',
  },
]

const notes = [
  { title: 'Making AI imagery feel authored', tag: 'PROCESS 01', image: 5, copy: 'A practical look at consistency, art direction and the small decisions that keep generated work from feeling generic.' },
  { title: 'Designing motion from one still frame', tag: 'PROCESS 02', image: 3, copy: 'How pose, crop and implied momentum can define an entire motion system before animation starts.' },
  { title: 'The case for playful portfolios', tag: 'NOTE 03', image: 4, copy: 'Why a portfolio can be a designed experience rather than a neutral container for finished work.' },
]

function useRoute() {
  const [path, setPath] = useState(currentRoute)
  useEffect(() => {
    const onPopState = () => setPath(currentRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])
  const navigate = (to) => {
    if (to === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', routeHref(to))
    setPath(to)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
  return { path, navigate }
}

function RouteLink({ to, navigate, className = '', children, ...props }) {
  return <a href={routeHref(to)} className={className} onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }} {...props}>{children}</a>
}

function SiteHeader({ path, navigate }) {
  const active = path.startsWith('/work') ? 'work' : path === '/about' ? 'about' : path === '/content' ? 'content' : 'home'
  return <header className="site-header">
    <RouteLink to="/" navigate={navigate} className="site-brand" aria-label="LAILAI LAB home"><span>LAILAI</span><span>LAB</span></RouteLink>
    <nav aria-label="Primary navigation">
      <RouteLink to="/work" navigate={navigate} className={active === 'work' ? 'is-active' : ''}>Work</RouteLink>
      <RouteLink to="/about" navigate={navigate} className={active === 'about' ? 'is-active' : ''}>About</RouteLink>
      <RouteLink to="/content" navigate={navigate} className={active === 'content' ? 'is-active' : ''}>Content</RouteLink>
    </nav>
    <a className="header-contact" href="mailto:hello@lailai-lab.com">Let’s talk <span>↗</span></a>
  </header>
}

function Eye({ side }) {
  return <span className={`eye eye-${side}`} aria-hidden="true"><i /></span>
}

function StickerEyes() {
  return <div className="sticker sticker-eyes" aria-hidden="true">
    <span className="sticker-ring">PUPLOOP · DESIGN PORTFOLIO ·</span>
    <Eye side="left" /><Eye side="right" />
  </div>
}

function IdeaSticker() {
  return <img className="sticker sticker-idea" src={assetUrl('infj-plant-sticker.png')} alt="" aria-hidden="true" draggable="false" />
}

function HomePage({ navigate }) {
  const stageRef = useRef(null)
  useEffect(() => {
    const onPointerMove = (event) => {
      const stage = stageRef.current
      if (!stage) return
      const box = stage.getBoundingClientRect()
      const centerX = box.left + box.width / 2
      const centerY = box.top + box.height * .57
      const dx = Math.max(-1, Math.min(1, (event.clientX - centerX) / (box.width * .38)))
      const dy = Math.max(-1, Math.min(1, (event.clientY - centerY) / (box.height * .34)))
      stage.style.setProperty('--look-x', dx.toFixed(3))
      stage.style.setProperty('--look-y', dy.toFixed(3))
      stage.dataset.lookX = dx.toFixed(3)
      stage.dataset.lookY = dy.toFixed(3)
      stage.style.setProperty('--tilt-x', `${(dy * -2.2).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(dx * 2.7).toFixed(2)}deg`)
    }
    const onPointerLeave = () => {
      stageRef.current?.style.setProperty('--look-x', 0)
      stageRef.current?.style.setProperty('--look-y', 0)
      stageRef.current?.style.setProperty('--tilt-x', '0deg')
      stageRef.current?.style.setProperty('--tilt-y', '0deg')
      if (stageRef.current) {
        stageRef.current.dataset.lookX = '0.000'
        stageRef.current.dataset.lookY = '0.000'
      }
    }
    window.addEventListener('pointermove', onPointerMove)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return <main className="portfolio-page home-page">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <img className="glass-word" src={assetUrl('welcome-tube-frosted-white.png')} alt="" aria-hidden="true" draggable="false" />
    <section className="portfolio-stage" ref={stageRef} aria-label="LAILAI LAB design portfolio" data-look-x="0.000" data-look-y="0.000">
      <p className="microcopy microcopy-left">AI DESIGN PORTFOLIO</p><p className="microcopy microcopy-right">MOVE YOUR MOUSE</p>
      <div className="folder-scene">
        <div className="card-fan" aria-label="Project previews">
          {projects.map((project) => <button key={project.id} className="project-card" style={{ '--fan-angle': `${project.angle}deg`, '--fan-x': project.x, '--closed-x': project.closedX, '--fan-y': `${project.y}px`, '--fan-z': `${project.z}px`, '--card-index': project.id }} aria-label={`Open ${project.title} project`} onClick={() => navigate(`/work/${project.slug}`)}>
            <img src={assetUrl(`project-${project.id}.webp`)} alt="" draggable="false" />
            <span className="card-meta"><strong>{project.title}</strong><small>{project.date}</small></span>
          </button>)}
        </div>
        <div className="folder-back" aria-hidden="true"><span /></div>
        <div className="folder-front">
          <StickerEyes /><IdeaSticker /><strong className="owner-name">LAILAI LAB</strong>
          <button className="folder-arrow" type="button" aria-label="View selected work" onClick={() => navigate('/work')}><span>→</span></button>
          <span className="folder-shine" aria-hidden="true" />
        </div>
      </div>
      <p className="hover-hint"><span />Hover to explore<span /></p>
      <RouteLink to="/work" navigate={navigate} className="home-index-link">Selected work <span>↓</span></RouteLink>
    </section>
  </main>
}

function PageIntro({ eyebrow, title, copy }) {
  return <section className="page-intro"><p>{eyebrow}</p><h1>{title}</h1><div className="intro-copy"><span />{copy}</div></section>
}

function WorkPage({ navigate }) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Visual', 'Brand', 'Motion', 'Digital', 'AI Lab']
  const visibleProjects = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.category === filter), [filter])
  return <main className="content-page work-page">
    <PageIntro eyebrow="01 / SELECTED WORK" title={<>Playful ideas,<br /><em>built with intent.</em></>} copy="Brand worlds, AI-assisted imagery, motion systems and digital experiences made to feel clear, curious and alive." />
    <div className="work-toolbar"><p>{String(visibleProjects.length).padStart(2, '0')} projects</p><div className="filter-list" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
    <section className="work-grid" aria-live="polite">
      {visibleProjects.map((project, index) => <RouteLink key={project.id} to={`/work/${project.slug}`} navigate={navigate} className={`work-card ${index === 0 && filter === 'All' ? 'work-card-featured' : ''}`} style={{ '--project-accent': project.accent }}>
        <div className="work-card-image"><img src={assetUrl(`project-${project.id}.webp`)} alt={`${project.title} project cover`} /><span className="work-card-open">View case <b>↗</b></span></div>
        <div className="work-card-meta"><p>{project.category} · {project.year}</p><h2>{project.title}</h2><span>{project.date}</span></div>
      </RouteLink>)}
    </section>
  </main>
}

function AboutPage({ navigate }) {
  return <main className="content-page about-page">
    <PageIntro eyebrow="02 / ABOUT" title={<>Human taste.<br /><em>New tools.</em></>} copy="LAILAI LAB is an independent creative practice exploring the warm, expressive edge of AI-assisted design." />
    <section className="about-hero">
      <div className="about-image-wrap"><img src={assetUrl('project-4.webp')} alt="LAILAI LAB character-led design work" /><span>Independent creative practice · Shanghai / Everywhere</span></div>
      <div className="about-story"><p className="section-kicker">A small lab for big visual energy.</p><h2>We build identities and digital experiences that feel unmistakably made by people.</h2><p>Our process combines strategy, art direction, creative technology and rapid AI experimentation. The tools move fast; the point of view stays deliberate.</p><p>We work with culture-shaping teams on launches, brand worlds, characters, campaigns and expressive digital moments.</p><RouteLink to="/work" navigate={navigate} className="text-link">See selected work <span>→</span></RouteLink></div>
    </section>
    <section className="capabilities-section"><div><p className="section-number">02.1</p><h2>Capabilities</h2></div><ul><li><span>01</span>Creative direction</li><li><span>02</span>Brand identity</li><li><span>03</span>AI image systems</li><li><span>04</span>Motion direction</li><li><span>05</span>Digital experiences</li></ul></section>
    <section className="about-principles"><article><span>01</span><h3>Stay curious</h3><p>Every project starts with a question worth exploring, not a style waiting to be applied.</p></article><article><span>02</span><h3>Make it human</h3><p>Technology expands the palette. Taste, empathy and useful decisions shape the result.</p></article><article><span>03</span><h3>Build the system</h3><p>A strong visual moment matters more when it can grow into a coherent living language.</p></article></section>
  </main>
}

function ContentPage({ navigate }) {
  return <main className="content-page notes-page">
    <PageIntro eyebrow="03 / CONTENT" title={<>Notes from<br /><em>inside the lab.</em></>} copy="Experiments, practical process notes and visual observations from the space between design and emerging tools." />
    <section className="notes-grid">{notes.map((note, index) => <article className={`note-card note-${index + 1}`} key={note.title}><div className="note-image"><img src={assetUrl(`project-${note.image}.webp`)} alt="" /></div><div className="note-copy"><p>{note.tag} · 5 MIN READ</p><h2>{note.title}</h2><span>{note.copy}</span><button type="button" onClick={() => navigate(`/work/${projects[note.image - 1].slug}`)}>Open related project <b>↗</b></button></div></article>)}</section>
    <section className="contact-panel"><p>Have a project, a strange idea,<br />or just want to compare notes?</p><a href="mailto:hello@lailai-lab.com">hello@lailai-lab.com <span>↗</span></a><div><span>Instagram</span><span>Behance</span><span>Shanghai · CST</span></div></section>
  </main>
}

function ProjectPage({ project, navigate }) {
  const currentIndex = projects.findIndex((item) => item.id === project.id)
  const nextProject = projects[(currentIndex + 1) % projects.length]
  return <main className="project-page" style={{ '--project-accent': project.accent }}>
    <section className="project-intro"><RouteLink to="/work" navigate={navigate} className="back-link"><span>←</span> All work</RouteLink><p className="project-count">{String(project.id).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</p><h1>{project.title}</h1><p className="project-blurb">{project.blurb}</p><div className="project-services"><p><span>Year</span>{project.year}</p><p><span>Category</span>{project.category}</p><p><span>Scope</span>{project.services.join(' · ')}</p></div></section>
    <section className="project-visual project-visual-hero"><img src={assetUrl(`project-${project.id}.webp`)} alt={`${project.title} main project visual`} /><span>{project.label} · LAILAI LAB</span></section>
    <section className="case-copy"><article><span>01 / CHALLENGE</span><h2>{project.challenge}</h2></article><article><span>02 / APPROACH</span><p>{project.approach}</p></article><article><span>03 / OUTCOME</span><p>{project.outcome}</p></article></section>
    <section className="project-detail-grid"><figure className="project-detail-large"><img src={assetUrl(`project-${project.id}.webp`)} alt={`${project.title} detail crop one`} /></figure><figure className="project-detail-small"><img src={assetUrl(`project-${project.id}.webp`)} alt={`${project.title} detail crop two`} /></figure><div className="project-quote"><p>“Make the system clear enough to grow, and playful enough to remember.”</p><span>LAILAI LAB / creative principle</span></div></section>
    <section className="next-project"><p>NEXT PROJECT · {String(nextProject.id).padStart(2, '0')}</p><RouteLink to={`/work/${nextProject.slug}`} navigate={navigate}><span>{nextProject.title}</span><b>→</b></RouteLink><img src={assetUrl(`project-${nextProject.id}.webp`)} alt="" /></section>
  </main>
}

function SiteFooter({ navigate }) {
  return <footer className="site-footer"><RouteLink to="/" navigate={navigate} className="footer-brand">LAILAI LAB</RouteLink><p>Independent creative practice<br />for playful visual futures.</p><div><RouteLink to="/work" navigate={navigate}>Work</RouteLink><RouteLink to="/about" navigate={navigate}>About</RouteLink><RouteLink to="/content" navigate={navigate}>Content</RouteLink><a href="mailto:hello@lailai-lab.com">Email ↗</a></div><small>© 2026 LAILAI LAB · ALL PLAY, ALL RIGHTS RESERVED</small></footer>
}

export function App() {
  const { path, navigate } = useRoute()
  const projectSlug = path.startsWith('/work/') ? path.slice('/work/'.length).split('/')[0] : null
  const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : null
  const isHome = path === '/'
  let page
  if (project) page = <ProjectPage project={project} navigate={navigate} />
  else if (path === '/work') page = <WorkPage navigate={navigate} />
  else if (path === '/about') page = <AboutPage navigate={navigate} />
  else if (path === '/content') page = <ContentPage navigate={navigate} />
  else page = <HomePage navigate={navigate} />
  return <div className={`site-app ${isHome ? 'site-app-home' : ''}`}><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader path={path} navigate={navigate} /><div id="main-content">{page}</div>{!isHome && <SiteFooter navigate={navigate} />}</div>
}
