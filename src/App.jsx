import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  MoonStar,
  Phone,
  Search,
  Sparkles,
  SunMedium,
  Terminal,
  X,
} from 'lucide-react';
import {
  aboutBlurb,
  aboutMore,
  educationTimeline,
  experience,
  faqItems,
  learningStages,
  navItems,
  profile,
  projectFilters,
  projects,
  quickStats,
  skillDetails,
  skillToTech,
  terminalCommands,
  valueCards,
} from './data/siteData';

const CURRENT_YEAR = new Date().getFullYear();
const pageTransition = { duration: 0.4, ease: 'easeOut' };

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

// Moves the radial "spotlight" on cards to follow the pointer.
function trackSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function projectsForSkill(skillName) {
  const techs = skillToTech[skillName] || [];
  if (techs.length === 0) return [];
  return projects.filter((project) => project.technologies.some((tech) => techs.includes(tech)));
}

function useFinePointer() {
  const [fine, setFine] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : false,
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return fine;
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container not-found">
          <span className="not-found-code">!</span>
          <h3>Something went wrong rendering this page.</h3>
          <p className="muted">Please refresh, or go back to the home page.</p>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.href = '/';
            }}
          >
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/* App shell                                                                  */
/* -------------------------------------------------------------------------- */

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <PortfolioApp />
      </MotionConfig>
    </BrowserRouter>
  );
}

function PortfolioApp() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
    } catch {
      // Storage can be unavailable in private modes.
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors.
    }
  }, [theme]);

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    if (menuOpen) setMenuOpen(false);
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = profile.portfolioTitle;
  }, [location.pathname]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  const notify = useCallback((message) => setToast(message), []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <div className="site-shell">
        <div className="ambient" aria-hidden="true">
          <span className="ambient-blob blob-1" />
          <span className="ambient-blob blob-2" />
          <span className="ambient-grid" />
        </div>
        <Header theme={theme} toggleTheme={toggleTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <main className="page-shell" id="main">
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={pageTransition}
              >
                <Routes location={location}>
                  <Route path="/" element={<HomePage notify={notify} />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/contact" element={<ContactPage notify={notify} />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </ErrorBoundary>
        </main>

        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <AnimatePresence>
          {toast ? (
            <motion.div
              className="toast"
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
            >
              <Check size={16} /> {toast}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}

function Header({ theme, toggleTheme, menuOpen, setMenuOpen }) {
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link to="/" className="brand" aria-label="Prathamesh Shende home" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">PS</span>
            <span className="brand-text">
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </span>
          </Link>

          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <a className="nav-link nav-resume-mobile" href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download size={16} /> Download Resume
            </a>
          </nav>

          <div className="nav-actions">
            <a className="resume-button" href={profile.resumeUrl} download={profile.resumeFileName} title="Download resume (PDF)">
              <Download size={16} />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  className="icon-swap"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {menuOpen ? <div className="nav-overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" /> : null}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared building blocks                                                     */
/* -------------------------------------------------------------------------- */

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </Reveal>
  );
}

function PageSection({ children }) {
  return <div className="page-section">{children}</div>;
}

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function TypedRole() {
  const reduce = useReducedMotion();
  const roles = profile.rotatingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(reduce ? roles[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    if (reduce) {
      const timer = setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length);
        setText(roles[(roleIndex + 1) % roles.length]);
      }, 2600);
      return () => clearTimeout(timer);
    }
    let delay = deleting ? 38 : 75;
    if (!deleting && text === current) delay = 1600;
    if (deleting && text === '') delay = 250;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, roles, reduce]);

  return (
    <span className="typed-role" aria-hidden="true">
      {text}
      <span className="caret" />
    </span>
  );
}

const flowNodes = [
  { label: 'Client', sub: 'React · Axios' },
  { label: 'REST API', sub: 'Spring Boot' },
  { label: 'Service Layer', sub: 'Business logic' },
  { label: 'Repository', sub: 'Spring Data JPA' },
  { label: 'Database', sub: 'MySQL' },
];

function HeroVisual() {
  const finePointer = useFinePointer();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 18 });

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % (flowNodes.length + 2)), reduce ? 2200 : 900);
    return () => clearInterval(timer);
  }, [reduce]);

  const handleMove = (event) => {
    if (!finePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const responseVisible = step >= flowNodes.length;

  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <motion.div className="visual-panel" style={finePointer ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}>
        <div className="window-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <code>GET /api/candidate/prathamesh</code>
        </div>
        <div className="flow" aria-label="Request flow through a Spring Boot application">
          {flowNodes.map((node, index) => (
            <div key={node.label} className={`flow-node ${step === index ? 'active' : ''} ${step > index ? 'done' : ''}`}>
              <span className="flow-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{node.label}</strong>
                <small>{node.sub}</small>
              </div>
              {index < flowNodes.length - 1 ? <span className="flow-link" aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
        <motion.pre
          className="response-card"
          aria-hidden={!responseVisible}
          initial={false}
          animate={{ opacity: responseVisible ? 1 : 0, y: responseVisible ? 0 : 14, scale: responseVisible ? 1 : 0.96 }}
          transition={{ duration: 0.3 }}
        >
          <span className="status-ok">200 OK</span>
          {`{
  "name": "Prathamesh",
  "role": "Developer",
  "status": "ready_to_join"
}`}
        </motion.pre>
        <span className="chip chip-a">Java</span>
        <span className="chip chip-b">Spring Boot</span>
        <span className="chip chip-c">React</span>
        <span className="chip chip-d">Python</span>
      </motion.div>
    </motion.div>
  );
}

function Hero({ notify }) {
  const badges = ['B.E. CSE · 2026', 'Java Full Stack', 'Python & AI', 'Open to work'];

  return (
    <section className="hero-section container">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="badge-row">
            {badges.map((badge, index) => (
              <motion.span
                key={badge}
                className={index === badges.length - 1 ? 'info-badge live' : 'info-badge'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.08 }}
              >
                {index === badges.length - 1 ? <span className="live-dot" aria-hidden="true" /> : null}
                {badge}
              </motion.span>
            ))}
          </div>

          <h1>
            <span className="hello">Hi, I&apos;m</span>
            <span className="heading-block gradient-text">{profile.name}</span>
            <span className="sr-only">{profile.role}</span>
            <TypedRole />
          </h1>

          <p className="hero-title">{profile.heroHeadline}</p>
          <p className="lead">{profile.intro}</p>

          <div className="cta-row">
            <Link to="/projects" className="primary-button">
              View My Projects <ArrowRight size={18} />
            </Link>
            <a className="ghost-button" href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <GithubIcon size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <BriefcaseBusiness size={18} />
            </a>
            <EmailMenu notify={notify} variant="icon" />
            <span className="hero-location">
              <MapPin size={15} /> {profile.location}
            </span>
          </div>
        </motion.div>
      </div>

      <HeroVisual />
    </section>
  );
}

function CountUp({ value, plain }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(plain || reduce ? value : 0);

  useEffect(() => {
    if (!inView || plain || reduce) return undefined;
    let frame;
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, plain, reduce]);

  return <span ref={ref}>{display}</span>;
}

function QuickProfile() {
  return (
    <section className="container quick-profile">
      <div className="quick-profile-grid">
        {quickStats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06}>
            <div className="quick-stat-card spotlight" onPointerMove={trackSpotlight}>
              <span className="stat-value">
                <CountUp value={stat.value} plain={stat.plain} />
                {stat.suffix}
              </span>
              <small>{stat.label}</small>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive terminal                                                       */
/* -------------------------------------------------------------------------- */

function terminalResponse(command) {
  switch (command) {
    case 'help':
      return [`Available commands: ${terminalCommands.join(', ')}`];
    case 'about':
      return [aboutBlurb];
    case 'skills':
      return [
        'Languages : Java, Python, SQL, JavaScript',
        'Backend   : Spring Boot, Spring Data JPA, FastAPI, REST APIs',
        'Frontend  : React.js, HTML, CSS',
        'Data      : MySQL, PostgreSQL, H2',
        'AI/ML     : SBERT embeddings, FAISS vector search',
        'Testing   : JUnit, Mockito, REST Assured, TestNG, Postman',
      ];
    case 'projects':
      return [...projects.map((p, i) => `${String(i + 1).padStart(2, '0')}. ${p.title}`), 'Open the Projects page for details and GitHub links.'];
    case 'experience':
      return experience.map((e) => `${e.period}  ${e.role} @ ${e.company}`);
    case 'education':
      return educationTimeline.map((e) => `${e.period}  ${e.title} · ${e.detail}`);
    case 'contact':
      return [`email    : ${profile.email}`, `phone    : ${profile.phone}`, `linkedin : ${profile.linkedinLabel}`, `github   : ${profile.githubLabel}`];
    case 'resume':
      return ['Downloading Prathamesh_Shende_Resume.pdf ...'];
    case 'sudo hire prathamesh':
    case 'hire':
      return ['Permission granted. Great choice! Email me at ' + profile.email];
    default:
      return [`command not found: ${command}. Type 'help' to see what I can do.`];
  }
}

function DevTerminal() {
  const [history, setHistory] = useState([
    { type: 'out', text: "Welcome! This terminal works. Type a command or tap one below. Try 'help'." },
  ]);
  const [input, setInput] = useState('');
  const [past, setPast] = useState([]);
  const [pointer, setPointer] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const downloadRef = useRef(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [history]);

  const run = (raw) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setPast((p) => [command, ...p].slice(0, 20));
    setPointer(-1);
    if (command === 'clear') {
      setHistory([]);
      return;
    }
    setHistory((h) => [...h, { type: 'in', text: command }, ...terminalResponse(command).map((text) => ({ type: 'out', text }))]);
    if (command === 'resume') downloadRef.current?.click();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      run(input);
      setInput('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(pointer + 1, past.length - 1);
      if (past[next]) {
        setPointer(next);
        setInput(past[next]);
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = pointer - 1;
      setPointer(next);
      setInput(next >= 0 ? past[next] : '');
    } else if (event.key === 'Tab') {
      const match = terminalCommands.find((c) => input && c.startsWith(input.toLowerCase()));
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <Reveal>
      <div className="terminal">
        <div className="terminal-bar">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span className="terminal-title">
            <Terminal size={14} /> prathamesh@portfolio: ~
          </span>
        </div>
        <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus({ preventScroll: true })}>
          {history.map((line, index) => (
            <p key={`${index}-${line.text}`} className={line.type === 'in' ? 'term-in' : 'term-out'}>
              {line.type === 'in' ? <span className="prompt">$</span> : null}
              {line.text}
            </p>
          ))}
          <label className="term-input-row">
            <span className="prompt">$</span>
            <span className="sr-only">Terminal command</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="send"
              placeholder="type 'help'"
            />
          </label>
        </div>
        <div className="terminal-chips">
          {terminalCommands.map((command) => (
            <button key={command} type="button" onClick={() => run(command)}>
              {command}
            </button>
          ))}
        </div>
        <a ref={downloadRef} href={profile.resumeUrl} download={profile.resumeFileName} hidden>
          resume
        </a>
      </div>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/* About & education                                                          */
/* -------------------------------------------------------------------------- */

function EducationCard() {
  return (
    <div className="education-card spotlight" onPointerMove={trackSpotlight}>
      <h3>
        <GraduationCap size={20} /> Education
      </h3>
      <ol className="edu-timeline">
        {educationTimeline.map((item) => (
          <li key={item.title} className="edu-item">
            <span className="edu-tag">{item.period}</span>
            <h4>{item.title}</h4>
            <p>{item.institute}</p>
            {item.university ? <p className="edu-uni">{item.university}</p> : null}
            <strong>{item.detail}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AboutContent({ full = false }) {
  return (
    <div className="about-grid">
      <Reveal>
        <div className="story-card spotlight" onPointerMove={trackSpotlight}>
          <p>{aboutBlurb}</p>
          {(full ? aboutMore : aboutMore.slice(0, 1)).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {!full ? (
            <Link to="/about" className="text-link">
              More about me <ArrowRight size={14} />
            </Link>
          ) : null}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <EducationCard />
      </Reveal>
    </div>
  );
}

function AboutPage() {
  return (
    <PageSection>
      <div className="container section-block">
        <SectionTitle eyebrow="Who I Am" title="About Me" subtitle="A 2026 Computer Science graduate who builds backend, full-stack and AI-powered applications." />
        <AboutContent full />
      </div>
      <LearningJourney />
      <div className="container section-block">
        <SectionTitle eyebrow="Why Work With Me" title="What I Bring" />
        <ValueGrid />
      </div>
    </PageSection>
  );
}

function ValueGrid() {
  return (
    <div className="value-grid">
      {valueCards.map((card, index) => (
        <Reveal key={card.title} delay={index * 0.05}>
          <div className="value-card spotlight" onPointerMove={trackSpotlight}>
            <span className="value-index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function LearningJourney() {
  const [activeStage, setActiveStage] = useState('building');
  const stageLabels = { foundation: 'Foundation', building: 'Building', exploring: 'Exploring' };

  return (
    <section className="container section-block learning-block">
      <SectionTitle eyebrow="Foundation · Building · Exploring" title="Learning Journey" subtitle="What I have mastered, what I build with every day, and what I am exploring next." />
      <Reveal className="journey-wrap">
        <div className="journey-flow" role="tablist" aria-label="Learning journey stages">
          {Object.entries(stageLabels).map(([key, label], index) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeStage === key}
              className={activeStage === key ? 'journey-step active' : 'journey-step'}
              onClick={() => setActiveStage(key)}
            >
              {activeStage === key ? <motion.span layoutId="journey-pill" className="journey-pill" /> : null}
              <span className="journey-step-index">{index + 1}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="journey-panel" role="tabpanel">
          <ul>
            {learningStages[activeStage].map((item, index) => (
              <motion.li key={`${activeStage}-${item}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

function SkillMarquee() {
  const names = skillDetails.map((s) => s.name);
  const half = Math.ceil(names.length / 2);
  const rows = [names.slice(0, half), names.slice(half)];

  return (
    <div className="marquee-wrap">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className={`marquee ${rowIndex === 1 ? 'reverse' : ''}`}>
          <div className="marquee-track">
            {[...row, ...row].map((name, index) => (
              <Link key={`${name}-${index}`} to={`/skills?skill=${encodeURIComponent(name)}`} className="marquee-item" aria-hidden={index >= row.length} tabIndex={index >= row.length ? -1 : 0}>
                {name}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');
  const selectedName = searchParams.get('skill');
  const selected = skillDetails.find((s) => s.name === selectedName) || null;
  const filters = ['All', ...new Set(skillDetails.map((s) => s.category))];

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillDetails.filter(
      (skill) =>
        (activeFilter === 'All' || skill.category === activeFilter) &&
        (!q || skill.name.toLowerCase().includes(q) || skill.description.toLowerCase().includes(q)),
    );
  }, [activeFilter, query]);

  const select = (name) => {
    if (name === selectedName) setSearchParams({}, { replace: true });
    else setSearchParams({ skill: name }, { replace: true });
  };

  const usedIn = selected ? projectsForSkill(selected.name) : [];

  return (
    <PageSection>
      <div className="container section-block">
        <SectionTitle
          eyebrow="What I Know"
          title="Technical Skills"
          subtitle="Tap any skill to see the projects where I actually used it."
        />

        <Reveal className="skills-toolbar">
          <label className="search-box">
            <Search size={16} />
            <span className="sr-only">Search skills</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search skills, e.g. Spring" />
          </label>
          <div className="filter-row" aria-label="Skill filters">
            {filters.map((filter) => (
              <button key={filter} type="button" className={filter === activeFilter ? 'filter-btn active' : 'filter-btn'} onClick={() => setActiveFilter(filter)}>
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence>
          {selected ? (
            <motion.div
              className="skill-proof"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="skill-proof-inner">
                <div className="skill-proof-head">
                  <div>
                    <span className="skill-category">{selected.category}</span>
                    <h3>{selected.name}</h3>
                    <p>{selected.description}</p>
                  </div>
                  <button type="button" className="icon-button" onClick={() => select(selected.name)} aria-label="Close skill details">
                    <X size={16} />
                  </button>
                </div>
                {usedIn.length > 0 ? (
                  <>
                    <h4>Used in {usedIn.length} project{usedIn.length > 1 ? 's' : ''}</h4>
                    <div className="proof-grid">
                      {usedIn.map((project) => (
                        <Link key={project.id} to={`/projects?project=${project.id}`} className="proof-card">
                          <img src={project.image} alt="" loading="lazy" width="120" height="63" />
                          <span>{project.title}</span>
                          <ArrowRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="muted">{selected.proof || 'Used throughout my coursework and projects.'}</p>
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const count = projectsForSkill(skill.name).length;
              return (
                <motion.button
                  layout
                  key={skill.name}
                  type="button"
                  className={`skill-card spotlight ${selectedName === skill.name ? 'selected' : ''}`}
                  onPointerMove={trackSpotlight}
                  onClick={() => select(skill.name)}
                  aria-pressed={selectedName === skill.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="skill-category">{skill.category}</span>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                  <span className="skill-count">{count > 0 ? `Used in ${count} project${count > 1 ? 's' : ''}` : 'Internship / daily use'}</span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
        {filteredSkills.length === 0 ? <p className="empty-state">No skills match “{query}”.</p> : null}
      </div>
    </PageSection>
  );
}

/* -------------------------------------------------------------------------- */
/* Experience                                                                 */
/* -------------------------------------------------------------------------- */

function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div className="timeline" ref={ref}>
      <motion.span className="timeline-line" initial={{ scaleY: 0 }} animate={{ scaleY: inView ? 1 : 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} aria-hidden="true" />
      {experience.map((item, index) => (
        <TimelineCard key={`${item.company}-${item.period}`} item={item} index={index} defaultOpen={index === 0} />
      ))}
    </div>
  );
}

function TimelineCard({ item, index, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Reveal delay={index * 0.12}>
      <article className="timeline-item">
        <div className="timeline-dot" aria-hidden="true" />
        <div className="timeline-card spotlight" onPointerMove={trackSpotlight}>
          <div className="timeline-head">
            <div>
              <span className="timeline-company">{item.company}</span>
              <h3>{item.role}</h3>
            </div>
            <button type="button" className="mini-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
              {open ? 'Hide details' : 'View details'}
              <motion.span animate={{ rotate: open ? 180 : 0 }} className="icon-swap">
                <ChevronDown size={16} />
              </motion.span>
            </button>
          </div>
          <div className="timeline-meta">
            <span>
              <MapPin size={14} /> {item.location}
            </span>
            <span>{item.period}</span>
          </div>
          <div className="tech-tags">
            {item.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <AnimatePresence initial={false}>
            {open ? (
              <motion.ul
                className="detail-list"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      </article>
    </Reveal>
  );
}

function ExperiencePage() {
  return (
    <PageSection>
      <div className="container section-block experience-page">
        <SectionTitle eyebrow="Experience" title="Career Timeline" subtitle="Internships in Java full stack development and cyber security." />
        <Timeline />
      </div>
      <div className="container section-block">
        <SectionTitle eyebrow="Education" title="Academic Background" />
        <Reveal>
          <EducationCard />
        </Reveal>
      </div>
    </PageSection>
  );
}

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

function ProjectCard({ project, onSelect, index = 0 }) {
  const finePointer = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const handleMove = (event) => {
    trackSpotlight(event);
    if (!finePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.article
      layout
      className="project-card spotlight"
      style={finePointer ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.04 }}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      <div className="project-visual">
        <img src={project.image} alt={`${project.title} cover illustration`} loading="lazy" width="1200" height="630" />
        <span className="project-number">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-info">
        <div className="project-tags">
          {project.categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.technologies.length > 5 ? <span>+{project.technologies.length - 5}</span> : null}
        </div>
        <div className="project-footer">
          <span className="project-view-detail">
            View details <ArrowRight size={14} />
          </span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open GitHub repository for ${project.title}`}
          >
            <GithubIcon size={14} />
            <span>GitHub</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function useProjectModal(list) {
  const [searchParams, setSearchParams] = useSearchParams();
  const openId = searchParams.get('project');
  const selectedIndex = list.findIndex((p) => p.id === openId);
  const selected = selectedIndex >= 0 ? list[selectedIndex] : null;

  const open = useCallback(
    (project) => {
      const next = new URLSearchParams(searchParams);
      next.set('project', project.id);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );
  const close = useCallback(() => {
    const next = new URLSearchParams(searchParams);
    next.delete('project');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);
  const step = useCallback(
    (delta) => {
      if (selectedIndex < 0) return;
      open(list[(selectedIndex + delta + list.length) % list.length]);
    },
    [list, selectedIndex, open],
  );

  return { selected, selectedIndex, open, close, step };
}

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (project) =>
        (activeFilter === 'All' || project.categories.includes(activeFilter)) &&
        (!q ||
          project.title.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.technologies.some((t) => t.toLowerCase().includes(q))),
    );
  }, [activeFilter, query]);

  const modal = useProjectModal(projects);

  return (
    <PageSection>
      <div className="container section-block project-page">
        <SectionTitle
          eyebrow="What I’ve Built"
          title="Projects"
          subtitle="Eight projects across Java full stack, testing, AI and security. Open any project for its architecture, features and GitHub link."
        />

        <Reveal className="skills-toolbar">
          <label className="search-box">
            <Search size={16} />
            <span className="sr-only">Search projects</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or tech, e.g. React" />
          </label>
          <div className="filter-row" aria-label="Project filters">
            {projectFilters.map((filter) => (
              <button key={filter} type="button" className={filter === activeFilter ? 'filter-btn active' : 'filter-btn'} onClick={() => setActiveFilter(filter)}>
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="result-count" aria-live="polite">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} onSelect={modal.open} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
        {filteredProjects.length === 0 ? <p className="empty-state">No projects match your search.</p> : null}
      </div>

      <ProjectModal project={modal.selected} index={modal.selectedIndex} total={projects.length} onClose={modal.close} onStep={modal.step} />
    </PageSection>
  );
}

function ProjectModal({ project, index, total, onClose, onStep }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onStep]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close project details">
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div key={project.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
                <div className="modal-cover">
                  <img src={project.image} alt={`${project.title} cover illustration`} width="1200" height="630" />
                </div>

                <div className="modal-header">
                  <div className="project-tags">
                    {project.categories.map((category) => (
                      <span key={category}>{category}</span>
                    ))}
                  </div>
                  <h3 id="project-modal-title">{project.title}</h3>
                  <div className="tech-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="modal-github-action">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="primary-button small-btn">
                      <GithubIcon size={16} />
                      <span>View on GitHub</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div className="modal-body">
                  <div className="modal-section">
                    <h4>Overview</h4>
                    <p>{project.description}</p>
                  </div>
                  <div className="modal-split">
                    <div className="modal-section">
                      <h4>Problem</h4>
                      <p>{project.problem}</p>
                    </div>
                    <div className="modal-section">
                      <h4>Solution</h4>
                      <p>{project.solution}</p>
                    </div>
                  </div>
                  <div className="modal-section">
                    <h4>Key Features</h4>
                    <ul className="detail-list">
                      {project.keyFeatures.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="modal-section">
                    <h4>Architecture</h4>
                    <ArchitectureDiagram steps={project.architecture} />
                  </div>
                  <div className="modal-section">
                    <h4>What I Learned</h4>
                    <div className="tech-tags">
                      {project.whatILearned.map((point) => (
                        <span key={point}>{point}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="modal-nav">
              <button type="button" className="ghost-button small" onClick={() => onStep(-1)} aria-label="Previous project">
                <ArrowLeft size={16} /> Previous
              </button>
              <span>
                {index + 1} / {total}
              </span>
              <button type="button" className="ghost-button small" onClick={() => onStep(1)} aria-label="Next project">
                Next <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

// Steps light up one after another, like a request flowing through the system.
function ArchitectureDiagram({ steps }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return undefined;
    const timer = setInterval(() => setActive((a) => (a + 1) % steps.length), 1100);
    return () => clearInterval(timer);
  }, [paused, reduce, steps.length]);

  return (
    <div className="architecture-diagram" onMouseLeave={() => setPaused(false)}>
      {steps.map((step, index) => (
        <div key={step} className="architecture-step">
          <button
            type="button"
            className={`architecture-node ${index === active ? 'active' : ''} ${index < active ? 'passed' : ''}`}
            onMouseEnter={() => {
              setPaused(true);
              setActive(index);
            }}
            onFocus={() => {
              setPaused(true);
              setActive(index);
            }}
            onClick={() => {
              setPaused(true);
              setActive(index);
            }}
          >
            <span className="architecture-index">{index + 1}</span>
            {step}
          </button>
          {index < steps.length - 1 ? (
            <span className={`architecture-arrow ${index < active ? 'lit' : ''}`} aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Contact                                                                    */
/* -------------------------------------------------------------------------- */

// Email links that work on every computer. A plain mailto: link does nothing
// when no desktop email app is set up (common on Windows with Gmail in a browser),
// so visitors choose Gmail, Outlook, their default app, or copy the address.
function gmailComposeUrl(subject = '', body = '') {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function outlookComposeUrl(subject = '', body = '') {
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(profile.email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function copyText(text, notify, done = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
    notify?.(done);
  } catch {
    notify?.(text);
  }
}

function EmailMenu({ notify, variant = 'text', subject = 'Opportunity for Prathamesh Shende' }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointer = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const options = [
    { label: 'Open in Gmail', href: gmailComposeUrl(subject), external: true },
    { label: 'Open in Outlook', href: outlookComposeUrl(subject), external: true },
    { label: 'Default email app', href: `mailto:${profile.email}?subject=${encodeURIComponent(subject)}` },
  ];

  return (
    <span className={`email-menu ${variant}`} ref={wrapRef}>
      <button
        type="button"
        className={variant === 'icon' ? 'email-trigger icon' : 'email-trigger'}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={variant === 'icon' ? 'Email Prathamesh' : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {variant === 'icon' ? <Mail size={18} /> : profile.email}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.span
            className="email-popover"
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            {options.map((option) => (
              <a
                key={option.label}
                role="menuitem"
                href={option.href}
                onClick={() => setOpen(false)}
                {...(option.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {option.external ? <ExternalLink size={14} /> : <Mail size={14} />} {option.label}
              </a>
            ))}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                copyText(profile.email, notify, 'Email address copied');
                setOpen(false);
              }}
            >
              <Copy size={14} /> Copy address
            </button>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}

function ContactDetails({ notify }) {
  const items = [
    { icon: <Phone size={18} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: <MapPin size={18} />, label: 'Location', value: profile.location },
    { icon: <BriefcaseBusiness size={18} />, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
    { icon: <Code2 size={18} />, label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  ];

  return (
    <div className="contact-details spotlight" onPointerMove={trackSpotlight}>
      <div className="contact-item email-item">
        <span className="contact-icon">
          <Mail size={18} />
        </span>
        <div>
          <span className="contact-label">Email</span>
          <EmailMenu notify={notify} />
        </div>
        <button type="button" className="icon-button" onClick={() => copyText(profile.email, notify, 'Email address copied')} aria-label="Copy email address" title="Copy email">
          <Copy size={15} />
        </button>
      </div>
      {items.map((item) => (
        <div key={item.label} className="contact-item">
          <span className="contact-icon">{item.icon}</span>
          <div>
            <span className="contact-label">{item.label}</span>
            {item.href ? (
              <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {item.value}
              </a>
            ) : (
              <span>{item.value}</span>
            )}
          </div>
        </div>
      ))}
      <a className="primary-button resume-wide" href={profile.resumeUrl} download={profile.resumeFileName}>
        <Download size={16} /> Download Resume (PDF)
      </a>
    </div>
  );
}

// The form sends messages straight from the page, so visitors don't need an email app.
// - If VITE_WEB3FORMS_KEY is set (see .env.example), it uses Web3Forms.
// - Otherwise it uses FormSubmit, which needs no signup: the very first message sends
//   an activation email to the address below, and messages arrive after you click "Activate".
// If sending fails, the visitor gets a pre-filled Gmail draft and a copy button instead.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

function ContactForm({ notify }) {
  const empty = { name: '', email: '', phone: '', subject: '', message: '', website: '' };
  const [formData, setFormData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [lastMessage, setLastMessage] = useState(null);

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Please enter a valid email address.';
    if (formData.phone && !/^\+?[\d\s-]{7,15}$/.test(formData.phone)) next.phone = 'Please enter a valid phone number.';
    if (!formData.subject.trim()) next.subject = 'Please add a subject.';
    if (formData.message.trim().length < 15) next.message = 'Please write at least 15 characters.';
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const draftBody = (data) => `${data.message}\n\n— ${data.name}\n${data.email}${data.phone ? `\n${data.phone}` : ''}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('invalid');
      return;
    }

    // Hidden "website" field: real visitors never fill it, spam bots usually do.
    if (formData.website) {
      setStatus('sent');
      setFormData(empty);
      return;
    }

    const { name, email, phone, subject, message } = formData;
    setLastMessage({ name, email, phone, subject, message });
    setStatus('sending');

    try {
      let ok = false;
      let info = '';
      if (WEB3FORMS_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Portfolio contact form', subject: `Portfolio: ${subject}`, name, email, phone, message }),
        });
        const result = await response.json();
        ok = response.ok && result.success;
        info = result.message || '';
      } else {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, phone, subject, message, _subject: `Portfolio: ${subject}`, _replyto: email, _template: 'table', _captcha: 'false' }),
        });
        const result = await response.json();
        ok = response.ok && String(result.success) === 'true';
        info = result.message || '';
      }

      if (ok) {
        setStatus('sent');
        setFormData(empty);
      } else if (/activat/i.test(info)) {
        setStatus('activation');
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    }
  };

  const field = (name, label, props = {}) => (
    <label className={props.full ? 'full-width' : undefined}>
      <span>{label}</span>
      {props.textarea ? (
        <textarea name={name} value={formData[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} rows="5" placeholder={props.placeholder} />
      ) : (
        <input type={props.type || 'text'} name={name} value={formData[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} placeholder={props.placeholder} autoComplete={props.autoComplete} />
      )}
      {errors[name] ? <small className="field-error">{errors[name]}</small> : null}
    </label>
  );

  const fallback = lastMessage ? (
    <div className="fallback-actions">
      <a className="ghost-button small" href={gmailComposeUrl(lastMessage.subject, draftBody(lastMessage))} target="_blank" rel="noopener noreferrer">
        <ExternalLink size={14} /> Send with Gmail instead
      </a>
      <button type="button" className="ghost-button small" onClick={() => copyText(`${profile.email}\n\n${lastMessage.subject}\n\n${draftBody(lastMessage)}`, notify, 'Message copied')}>
        <Copy size={14} /> Copy message
      </button>
    </div>
  ) : null;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {field('name', 'Full Name', { placeholder: 'Your name', autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
        {field('phone', 'Phone (optional)', { type: 'tel', placeholder: '+91 …', autoComplete: 'tel' })}
        {field('subject', 'Subject', { placeholder: 'Role or opportunity' })}
      </div>
      {field('message', 'Message', { textarea: true, full: true, placeholder: 'Tell me about the role or opportunity' })}
      <label className="hp-field" aria-hidden="true">
        Website
        <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
          <ArrowRight size={16} />
        </button>
      </div>

      <div aria-live="polite">
        {status === 'sent' ? <div className="form-success">Thanks! Your message has been sent. I’ll get back to you soon.</div> : null}
        {status === 'activation' ? (
          <div className="form-error">
            The contact form is being set up, so this message wasn’t delivered yet. Please use one of these options for now:
            {fallback}
          </div>
        ) : null}
        {status === 'failed' ? (
          <div className="form-error">
            Sorry, the message couldn’t be sent. You can send it another way:
            {fallback}
          </div>
        ) : null}
        {status === 'invalid' ? <div className="form-error">Please fix the highlighted fields.</div> : null}
      </div>
    </form>
  );
}

function ContactSection({ notify }) {
  return (
    <div className="contact-layout">
      <Reveal>
        <ContactDetails notify={notify} />
      </Reveal>
      <Reveal delay={0.1}>
        <ContactForm notify={notify} />
      </Reveal>
    </div>
  );
}

function ContactPage({ notify }) {
  return (
    <PageSection>
      <div className="container section-block contact-page">
        <SectionTitle eyebrow="Get in Touch" title="Contact Me" subtitle="Hiring for a developer role? I’d love to hear from you. I usually reply within a day." />
        <ContactSection notify={notify} />
      </div>
      <div className="container section-block faq-block">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
        <FAQ />
      </div>
    </PageSection>
  );
}

/* -------------------------------------------------------------------------- */
/* Home                                                                       */
/* -------------------------------------------------------------------------- */

function HomePage({ notify }) {
  const featured = projects.filter((p) => p.featured);
  const modal = useProjectModal(projects);
  const navigate = useNavigate();

  return (
    <>
      <Hero notify={notify} />
      <QuickProfile />

      <div className="container section-block">
        <SectionTitle eyebrow="Who I Am" title="About Me" subtitle="A 2026 graduate who builds backend, full-stack and AI-powered applications." />
        <AboutContent />
      </div>

      <div className="container section-block">
        <SectionTitle eyebrow="Try It" title="Explore My Profile from the Terminal" subtitle="Type a command (or tap one) to get my skills, projects and contact details." />
        <DevTerminal />
      </div>

      <div className="container section-block skills-section">
        <SectionTitle eyebrow="What I Know" title="Skills" subtitle="Tap any skill to see the projects where I used it." />
        <Reveal>
          <SkillMarquee />
        </Reveal>
      </div>

      <div className="container section-block">
        <SectionTitle eyebrow="Experience" title="Career Timeline" subtitle="Internships in Java full stack development and cyber security." />
        <Timeline />
      </div>

      <div className="container section-block project-page">
        <SectionTitle eyebrow="What I’ve Built" title="Featured Projects" subtitle="Three highlights from my eight projects. Click a card for the architecture and details." />
        <div className="project-grid featured-grid">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} onSelect={modal.open} index={index} />
          ))}
        </div>
        <Reveal className="center-row">
          <button type="button" className="ghost-button" onClick={() => navigate('/projects')}>
            See all {projects.length} projects <ArrowRight size={16} />
          </button>
        </Reveal>
      </div>

      <div className="container section-block">
        <SectionTitle eyebrow="Why Work With Me" title="What I Bring" />
        <ValueGrid />
      </div>

      <div className="container section-block faq-block">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
        <FAQ />
      </div>

      <div className="container section-block contact-block">
        <SectionTitle eyebrow="Get in Touch" title="Contact Me" subtitle="Hiring for a developer role? I’d love to hear from you." />
        <ContactSection notify={notify} />
      </div>

      <ProjectModal project={modal.selected} index={modal.selectedIndex} total={projects.length} onClose={modal.close} onStep={modal.step} />
    </>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <Reveal key={item.question} delay={index * 0.04}>
            <div className={isOpen ? 'faq-item open' : 'faq-item'}>
              <button type="button" className="faq-question" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                <span>{item.question}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="icon-swap">
                  <ChevronDown size={18} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p>{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Global chrome                                                              */
/* -------------------------------------------------------------------------- */

function NotFoundPage() {
  return (
    <PageSection>
      <div className="container not-found">
        <span className="not-found-code">404</span>
        <h3>Looks like this page took a wrong turn.</h3>
        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </div>
    </PageSection>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h4>{profile.name}</h4>
          <p>
            {profile.role} · {profile.tagline}
          </p>
          <p className="footer-cta">
            <Sparkles size={14} /> Open to full-time developer roles
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.resumeUrl} download={profile.resumeFileName}>Resume</a>
        </nav>
        <p className="copyright">© {CURRENT_YEAR} {profile.name}. Built with React &amp; Vite.</p>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  const message = encodeURIComponent('Hi Prathamesh, I came across your portfolio and would like to discuss an opportunity.');
  return (
    <a className="whatsapp-float" href={`https://wa.me/${profile.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with Prathamesh" title="WhatsApp">
      <MessageSquareText size={20} />
    </a>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 420);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <button type="button" className={visible ? 'back-to-top visible' : 'back-to-top'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll back to top">
      <ArrowUp size={20} />
    </button>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min((window.scrollY / scrollable) * 100, 100) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />;
}

export default App;
