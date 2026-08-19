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
    angle: -16, openX: -244, openY: -58, openScale: 1.05, fanWidth: 148, fanHeight: 178, fanLayer: 1, delay: 0, closedOffset: -80, closedY: -20, closedAngle: -6, closedScale: .70, closedLayer: 1, accent: '#ff5ca8',
    services: ['Art direction', 'AI image', 'Brand world'],
    blurb: 'A bright identity system that turns youth culture into a kinetic, character-led visual language.',
    challenge: 'Build a flexible identity that could feel energetic across editorial, social and motion without losing its recognisable point of view.',
    approach: 'We combined playful character direction, compressed typography and a hot-pink graphic system. Every frame was designed to feel caught mid-movement.',
    outcome: 'A modular launch world with a distinct image language, campaign toolkit and social-first motion rules.',
  },
  {
    id: 2, slug: 'limitless', label: 'visual', category: 'Brand', title: 'Limitless', date: '4 / 12', year: '2026',
    angle: -7, openX: -148, openY: -94, openScale: 1.07, fanWidth: 154, fanHeight: 166, fanLayer: 3, delay: 34, closedOffset: -41, closedY: -22, closedAngle: -3, closedScale: .73, closedLayer: 2, accent: '#b8ef38',
    services: ['Identity', 'Campaign', '3D character'],
    blurb: 'An optimistic campaign identity built around movement, openness and a bold electric-green palette.',
    challenge: 'Create a youthful campaign system that could scale from a single expressive image to a full seasonal content programme.',
    approach: 'We treated the frame as a playground, pairing confident type with tactile 3D characters and graphic crops that always push beyond the edge.',
    outcome: 'A high-energy system with reusable campaign templates, character poses and an instantly recognisable colour signature.',
  },
  {
    id: 3, slug: 'jump-action', label: 'motion', category: 'Motion', title: 'Jump Action', date: '5 / 18', year: '2026',
    angle: -2, openX: -52, openY: -100, openScale: 1.07, fanWidth: 144, fanHeight: 144, fanLayer: 4, delay: 68, closedOffset: -3, closedY: -18, closedAngle: 1, closedScale: .68, closedLayer: 3, accent: '#43bdf4',
    services: ['Motion direction', '3D', 'Social toolkit'],
    blurb: 'A motion-first visual story where oversized gestures and playful characters turn every transition into an event.',
    challenge: 'Translate the physical joy of dance into a compact digital campaign that still reads clearly on small screens.',
    approach: 'We choreographed camera moves around a simple jump rhythm, then built flexible key poses and typographic beats for fast social edits.',
    outcome: 'A reusable motion kit spanning hero films, loops, stickers and short-form campaign modules.',
  },
  {
    id: 4, slug: 'design-portfolio', label: 'portfolio', category: 'Digital', title: 'Design Portfolio', date: '7 / 29', year: '2026',
    angle: 4, openX: 60, openY: -124, openScale: 1.07, fanWidth: 164, fanHeight: 174, fanLayer: 5, delay: 102, closedOffset: 25, closedY: -26, closedAngle: 3, closedScale: .78, closedLayer: 4, accent: '#6b42d8',
    services: ['Web design', 'Creative code', 'Interaction'],
    blurb: 'A compact digital portfolio that makes browsing feel like opening a playful, dimensional archive.',
    challenge: 'Present a wide range of visual work without turning the experience into a conventional grid of thumbnails.',
    approach: 'We organised the archive as tactile layers, using depth, responsive motion and crisp editorial typography to reward exploration.',
    outcome: 'A memorable portfolio experience with an intuitive content structure and a flexible foundation for future work.',
  },
  {
    id: 5, slug: 'puploop', label: 'character', category: 'AI Lab', title: 'Puploop', date: '8 / 16', year: '2026',
    angle: 8, openX: 152, openY: -48, openScale: 1.06, fanWidth: 140, fanHeight: 126, fanLayer: 3, delay: 136, closedOffset: 59, closedY: 15, closedAngle: 6, closedScale: .66, closedLayer: 5, accent: '#d8ff21',
    services: ['Character design', 'AI workflow', 'World building'],
    blurb: 'A curious character universe exploring how AI-assisted making can still feel warm, imperfect and deeply human.',
    challenge: 'Develop a family of characters that could remain consistent while moving across different AI image and animation workflows.',
    approach: 'We created a visual grammar for silhouette, material, expression and lighting, then tested it through a library of playful scenarios.',
    outcome: 'A repeatable character pipeline and a growing cast ready for campaigns, stories and interactive experiences.',
  },
  {
    id: 6, slug: 'rhythm-shift', label: 'dance', category: 'Motion', title: 'Rhythm Shift', date: '9 / 24', year: '2026',
    angle: 12, openX: 230, openY: -60, openScale: .96, fanWidth: 144, fanHeight: 188, fanLayer: 1, delay: 170, closedOffset: 88, closedY: -20, closedAngle: 8, closedScale: .68, closedLayer: 6, accent: '#ff5a35',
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
    <RouteLink to="/" navigate={navigate} className="site-brand" aria-label="LAILAI LAB home"><strong>LAILAI LAB</strong><small>AI / VISUAL / MOTION</small></RouteLink>
    <nav aria-label="Primary navigation">
      <RouteLink to="/work" navigate={navigate} className={active === 'work' ? 'is-active' : ''}>Work</RouteLink>
      <RouteLink to="/about" navigate={navigate} className={active === 'about' ? 'is-active' : ''}>About</RouteLink>
      <RouteLink to="/content" navigate={navigate} className={active === 'content' ? 'is-active' : ''}>Content</RouteLink>
      <a className="header-contact" href="mailto:hello@lailai-lab.com">Contact</a>
    </nav>
  </header>
}

function StickerEyes() {
  return <div className="sticker sticker-eyes" aria-hidden="true">
    <svg viewBox="0 0 109 109" role="presentation" focusable="false">
      <defs>
        <radialGradient id="sticker-yellow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(39 31) rotate(48) scale(69)">
          <stop stopColor="#fff36b" />
          <stop offset=".38" stopColor="#ffd91a" />
          <stop offset="1" stopColor="#ffbf00" />
        </radialGradient>
        <radialGradient id="sticker-eye-white" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(39 49) rotate(58) scale(24)">
          <stop stopColor="#fff" />
          <stop offset=".58" stopColor="#fff" />
          <stop offset=".82" stopColor="#f4f3ee" />
          <stop offset="1" stopColor="#d8d3c7" />
        </radialGradient>
        <radialGradient id="sticker-pupil-black" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1.5 -2) rotate(106) scale(13)">
          <stop stopColor="#303030" />
          <stop offset=".42" stopColor="#080808" />
          <stop offset="1" />
        </radialGradient>
        <filter id="sticker-drop" x="1" y="1" width="108" height="108" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="1.8" dy="3" stdDeviation="1.5" floodColor="#0f2731" floodOpacity=".42" />
        </filter>
        <filter id="sticker-eye-shadow" x="-30%" y="-30%" width="170%" height="180%" colorInterpolationFilters="sRGB">
          <feDropShadow dy="2.2" stdDeviation="2.1" floodColor="#071f29" floodOpacity=".36" />
        </filter>
        <clipPath id="sticker-left-eye-clip"><circle cx="42.5" cy="57" r="10.8" /></clipPath>
        <clipPath id="sticker-right-eye-clip"><circle cx="66.5" cy="52.2" r="10.8" /></clipPath>
        <path id="sticker-top-type" d="M20.5 52.5A35.5 35.5 0 0 1 89.5 52.5" />
        <path id="sticker-bottom-type" d="M22.5 72.5A37.5 37.5 0 0 0 87.5 72.5" />
      </defs>

      <circle cx="56.2" cy="57.2" r="46" fill="#123542" opacity=".74" />
      <circle cx="54.5" cy="54.5" r="45.7" fill="white" filter="url(#sticker-drop)" />
      <circle cx="54.5" cy="54.5" r="41.1" fill="url(#sticker-yellow)" stroke="#11181b" strokeWidth="1.05" />
      <circle cx="54.5" cy="54.5" r="39.4" fill="none" stroke="white" strokeOpacity=".55" strokeWidth=".85" />

      <path d="M19.8 48.2c-1.2 4.9-1 10.1.6 15" fill="none" stroke="#101619" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M89.2 43.2c1.7 4.8 2.2 10 1.3 15" fill="none" stroke="#101619" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M82 30.5l1.25 3.2 3.2 1.25-3.2 1.25L82 39.4l-1.25-3.2-3.2-1.25 3.2-1.25L82 30.5Z" fill="white" />

      <text className="sticker-svg-type">
        <textPath href="#sticker-top-type" startOffset="50%" textAnchor="middle">DESIGN PORTFOLIO</textPath>
      </text>
      <text className="sticker-svg-type sticker-svg-type-bottom">
        <textPath href="#sticker-bottom-type" startOffset="50%" textAnchor="middle">DESIGN PORTFOLIO</textPath>
      </text>

      <circle cx="42.5" cy="57" r="10.8" fill="url(#sticker-eye-white)" filter="url(#sticker-eye-shadow)" />
      <circle cx="66.5" cy="52.2" r="10.8" fill="url(#sticker-eye-white)" filter="url(#sticker-eye-shadow)" />

      <g clipPath="url(#sticker-left-eye-clip)">
        <g className="sticker-svg-pupil">
          <circle cx="42.5" cy="57" r="5.9" fill="url(#sticker-pupil-black)" />
          <circle cx="39.9" cy="53.7" r="1.65" fill="white" fillOpacity=".96" />
          <circle cx="45.1" cy="59.8" r=".95" fill="white" fillOpacity=".82" />
        </g>
      </g>
      <g clipPath="url(#sticker-right-eye-clip)">
        <g className="sticker-svg-pupil">
          <circle cx="66.5" cy="52.2" r="5.9" fill="url(#sticker-pupil-black)" />
          <circle cx="63.9" cy="48.9" r="1.65" fill="white" fillOpacity=".96" />
          <circle cx="69.1" cy="55" r=".95" fill="white" fillOpacity=".82" />
        </g>
      </g>
    </svg>
  </div>
}

function IdeaSticker() {
  return <img className="sticker sticker-idea" src={assetUrl('infj-plant-sticker.png')} alt="" aria-hidden="true" draggable="false" />
}

function HomePage({ navigate }) {
  const stageRef = useRef(null)
  useEffect(() => {
    let frame = 0
    let pointerX = 0
    let pointerY = 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stage = stageRef.current
    const sticker = stage?.querySelector('.sticker-eyes')

    const renderPointer = () => {
      frame = 0
      if (!stage) return
      const stickerBox = sticker?.getBoundingClientRect()
      const centerX = stickerBox ? stickerBox.left + stickerBox.width / 2 : window.innerWidth / 2
      const centerY = stickerBox ? stickerBox.top + stickerBox.height / 2 : window.innerHeight * .57
      const vectorX = pointerX - centerX
      const vectorY = pointerY - centerY
      const distance = Math.hypot(vectorX, vectorY)
      const responseRadius = Math.max(74, Math.min(window.innerWidth, window.innerHeight) * .18)
      const strength = Math.min(1, distance / responseRadius)
      const dx = distance ? (vectorX / distance) * strength : 0
      const dy = distance ? (vectorY / distance) * strength : 0
      const lookX = dx.toFixed(3)
      const lookY = dy.toFixed(3)

      stage.style.setProperty('--look-x', lookX)
      stage.style.setProperty('--look-y', lookY)
      stage.style.setProperty('--tilt-x', reduceMotion.matches ? '0deg' : `${(dy * -2.2).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', reduceMotion.matches ? '0deg' : `${(dx * 2.7).toFixed(2)}deg`)
      stage.dataset.lookX = lookX
      stage.dataset.lookY = lookY
    }

    const onPointerMove = (event) => {
      pointerX = event.clientX
      pointerY = event.clientY
      if (!frame) frame = window.requestAnimationFrame(renderPointer)
    }
    const onPointerLeave = () => {
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
      const stage = stageRef.current
      if (stage) {
        stage.style.setProperty('--look-x', 0)
        stage.style.setProperty('--look-y', 0)
        stage.style.setProperty('--tilt-x', '0deg')
        stage.style.setProperty('--tilt-y', '0deg')
        stage.dataset.lookX = '0.000'
        stage.dataset.lookY = '0.000'
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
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
        <div className="folder-float-group">
          <div className="card-fan" aria-label="Project previews">
            {projects.map((project) => <button key={project.id} className="project-card" style={{ '--fan-angle': `${project.angle}deg`, '--fan-x': project.openX, '--fan-y': project.openY, '--fan-open-scale': project.openScale, '--fan-width': project.fanWidth, '--fan-height': project.fanHeight, '--fan-layer': project.fanLayer, '--card-delay': `${project.delay}ms`, '--closed-offset': `${project.closedOffset}px`, '--closed-y': `${project.closedY}px`, '--closed-angle': `${project.closedAngle}deg`, '--closed-scale': project.closedScale, '--closed-layer': project.closedLayer, '--card-index': project.id }} aria-label={`Open ${project.title} project`} onClick={() => navigate(`/work/${project.slug}`)}>
              <img src={assetUrl(`project-${project.id}.webp`)} alt="" draggable="false" />
            </button>)}
          </div>
          <div className="folder-back" aria-hidden="true"><span /></div>
          <div className="folder-front">
            <StickerEyes /><IdeaSticker /><strong className="owner-name">LAILAI LAB</strong>
            <button className="folder-arrow" type="button" aria-label="View selected work" onClick={() => navigate('/work')}><span>→</span></button>
            <span className="folder-shine" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="home-project-count" aria-label="Six projects from 2026"><span aria-hidden="true" /><RouteLink to="/work" navigate={navigate}>06 PROJECTS · 2026</RouteLink></div>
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
