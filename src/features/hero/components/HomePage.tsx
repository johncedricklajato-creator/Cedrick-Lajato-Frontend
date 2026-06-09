import { type CSSProperties, useEffect, useRef, useState } from "react";
import { FadeUp } from "../../../shared/animations/FadeUp";
import { Reveal } from "../../../shared/animations/Reveal";
import {
  currentFocus,
  expertisePreview,
  homeStats,
  projects,
  timelinePreview,
} from "../../../shared/constants/portfolio";
import { BrandIcon } from "../../../shared/components/BrandIcon/BrandIcon";

// ── Hero Showcase Data ────────────────────────────────────────────────────────

interface ShowcaseSlide {
  label: string;
  src: string;
  alt: string;
  skills: Array<{ name: string; pos: CSSProperties }>;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

const slides: ShowcaseSlide[] = [
  {
    label: "Profile",
    src: `${base}/hero-showcase/profile.png`,
    alt: "Cennsei — professional introduction",
    skills: [
      { name: "Java",   pos: { top: "18%", left: "4%" } },
      { name: "Python", pos: { top: "38%", right: "3%" } },
      { name: "MySQL",  pos: { bottom: "28%", left: "4%" } },
    ],
  },
  {
    label: "Reach",
    src: `${base}/hero-showcase/reach.png`,
    alt: "Cennsei — innovation and connection",
    skills: [
      { name: "Flutter",  pos: { top: "22%", right: "4%" } },
      { name: "Supabase", pos: { bottom: "32%", right: "3%" } },
      { name: "GitHub",   pos: { bottom: "28%", left: "4%" } },
    ],
  },
  {
    label: "Approval",
    src: `${base}/hero-showcase/approval.png`,
    alt: "Cennsei — confidence and reliability",
    skills: [
      { name: "C++",    pos: { top: "18%", left: "4%" } },
      { name: "C#",     pos: { top: "18%", right: "4%" } },
      { name: "VS Code", pos: { bottom: "30%", right: "3%" } },
    ],
  },
  {
    label: "Welcome",
    src: `${base}/hero-showcase/welcome.png`,
    alt: "Cennsei — approachable collaboration",
    skills: [
      { name: "HTML", pos: { top: "20%", left: "4%" } },
      { name: "CSS",  pos: { top: "40%", right: "3%" } },
      { name: "Git",  pos: { bottom: "28%", left: "4%" } },
    ],
  },
];

// ── Skill Chip ────────────────────────────────────────────────────────────────

function SkillChip({
  name,
  pos,
  visible,
  index,
}: {
  name: string;
  pos: CSSProperties;
  visible: boolean;
  index: number;
}) {
  return (
    <span
      className="showcase-skill-chip"
      style={{
        ...pos,
        transitionDelay: visible ? `${0.3 + index * 0.12}s` : "0s",
        opacity: visible ? 1 : 0,
        animationPlayState: visible ? "running" : "paused",
      }}
      aria-hidden="true"
      title={name}
    >
      <span className="chip-icon">
        <BrandIcon name={name} size={26} />
      </span>
    </span>
  );
}

// ── Hero Showcase ─────────────────────────────────────────────────────────────

function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState<number | null>(null);
  const [chipsVisible, setChipsVisible] = useState(true);
  const touchStart = useRef<number | null>(null);

  // Auto-cycle every 4 seconds
  useEffect(() => {
    const id = window.setInterval(() => goTo((active + 1) % slides.length), 4000);
    return () => window.clearInterval(id);
  }, [active]);

  function goTo(index: number) {
    if (index === active) return;
    // Briefly hide chips on the outgoing slide before switching
    setChipsVisible(false);
    window.setTimeout(() => {
      setPrevActive(active);
      setActive(index);
      window.setTimeout(() => setChipsVisible(true), 60);
    }, 200);
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStart.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 40) {
      goTo(delta < 0
        ? (active + 1) % slides.length
        : (active - 1 + slides.length) % slides.length);
    }
    touchStart.current = null;
  }

  const slide = slides[active];

  return (
    <aside
      className="hero-showcase"
      aria-label="Interactive profile showcase"
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={handleTouchEnd}
    >
      {/* Ambient glow behind image */}
      <div className="showcase-ambient" aria-hidden="true" />

      {/* Image frame */}
      <div className="showcase-frame">
        {slides.map((s, i) => (
          <img
            key={s.label}
            src={s.src}
            alt={s.alt}
            className={`showcase-img${i === active ? " active" : i === prevActive ? " prev" : ""}`}
            draggable={false}
          />
        ))}

        {/* Skill chips — float around active image */}
        {slide.skills.map((chip, i) => (
          <SkillChip
            key={chip.name}
            name={chip.name}
            pos={chip.pos}
            visible={chipsVisible}
            index={i}
          />
        ))}

        {/* Bottom gradient fade */}
        <div className="showcase-fade" aria-hidden="true" />
      </div>

      {/* Dot / tab navigation */}
      <div className="showcase-dots" role="tablist" aria-label="Profile image tabs">
        {slides.map((s, i) => (
          <button
            key={s.label}
            role="tab"
            aria-selected={i === active}
            aria-label={s.label}
            className={`showcase-dot${i === active ? " active" : ""}`}
            onClick={() => goTo(i)}
            onMouseEnter={() => goTo(i)}
            type="button"
          >
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* Name badge at bottom of image */}
      <div className="showcase-badge" aria-hidden="true">
        <span className="showcase-badge-dot" />
        <strong>Cennsei</strong>
        <span>Available for opportunities</span>
      </div>
    </aside>
  );
}

// ── Home project illustration themes (matching ProjectsPage) ─────────────────
const homeProjectThemes = [
  { accent: "#22c55e", sublabel: "C# · .NET · WinForms",
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
        <rect x="8" y="10" width="48" height="5" rx="2" fill="#22c55e" opacity="0.9"/>
        <rect x="8" y="19" width="48" height="4" rx="2" fill="#22c55e" opacity="0.4"/>
        <rect x="8" y="27" width="48" height="4" rx="2" fill="#22c55e" opacity="0.3"/>
        <rect x="8" y="35" width="48" height="4" rx="2" fill="#22c55e" opacity="0.22"/>
        <rect x="24" y="10" width="1" height="29" fill="#22c55e" opacity="0.3"/>
        <rect x="40" y="10" width="1" height="29" fill="#22c55e" opacity="0.3"/>
        <text x="31" y="56" textAnchor="middle" fontSize="18" fontWeight="800" fill="#22c55e" opacity="0.85">$</text>
      </svg>
    )},
  { accent: "#63b3ed", sublabel: "Java · NetBeans · MySQL",
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
        <circle cx="32" cy="30" r="20" stroke="#63b3ed" strokeWidth="2.5" opacity="0.8"/>
        <circle cx="32" cy="30" r="2.5" fill="#63b3ed" opacity="0.9"/>
        <line x1="32" y1="30" x2="32" y2="14" stroke="#63b3ed" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
        <line x1="32" y1="30" x2="44" y2="36" stroke="#63b3ed" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
        <circle cx="48" cy="50" r="8" fill="#090d14" stroke="#63b3ed" strokeWidth="1.5"/>
        <polyline points="44,50 47,53 52,46" stroke="#63b3ed" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    )},
  { accent: "#a78bfa", sublabel: "Java · NetBeans · MySQL",
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="48" height="38" rx="5" stroke="#a78bfa" strokeWidth="2" opacity="0.8"/>
        <rect x="8" y="14" width="48" height="12" rx="5" fill="#a78bfa" opacity="0.2"/>
        <line x1="8" y1="26" x2="56" y2="26" stroke="#a78bfa" strokeWidth="1.5" opacity="0.35"/>
        <line x1="20" y1="9" x2="20" y2="19" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
        <line x1="44" y1="9" x2="44" y2="19" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
        {[[18,34],[28,34],[38,34],[48,34],[18,44],[28,44],[38,44]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="#a78bfa" opacity={i===3?"0.9":"0.35"}/>
        ))}
      </svg>
    )},
  { accent: "#f87171", sublabel: "Flutter · Dart · Supabase",
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
        <path d="M32 6 L54 16 L54 34 C54 46 32 58 32 58 C32 58 10 46 10 34 L10 16 Z"
              stroke="#f87171" strokeWidth="2" fill="#f87171" fillOpacity="0.1" opacity="0.9"/>
        <rect x="29.5" y="19" width="5" height="16" rx="2.5" fill="#f87171" opacity="0.9"/>
        <circle cx="32" cy="41" r="3" fill="#f87171" opacity="0.9"/>
      </svg>
    )},
];

/** Maps the old generic icon keys used in expertisePreview to real brand names */
const expertiseIconMap: Record<string, string> = {
  code:    "java",
  data:    "mysql",
  rocket:  "flutter",
  shield:  "c++",
};

/** Maps "Currently Exploring" pill labels to a representative brand icon */
const focusIconMap: Record<string, string> = {
  "Software Development":        "vscode",
  "Web Applications":            "html",
  "Database Systems":            "mysql",
  "UI/UX Design Principles":     "figma",
  "Modern Development Practices": "git",
};

// ── Page ──────────────────────────────────────────────────────────────────────

export function HomePage() {
  return (
    <div className="page-shell">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero section" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <FadeUp>
              <p className="eyebrow line">Computer Science Student &amp; Software Developer</p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h1>
                Building Modern Software Experiences That Solve{" "}
                <span>Real Problems.</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="hero-text">
                I&apos;m Cedrick Lajato, a Computer Science student passionate about software
                development, web technologies, databases, and creating meaningful digital
                solutions through continuous learning and hands-on development.
              </p>
            </FadeUp>
            <FadeUp delay={0.22}>
              <div className="action-row">
                <a className="button button-primary" href="#projects">
                  View Projects
                </a>
                <a
                  className="button button-secondary"
                  href="/cennsei-resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View and download resume"
                >
                  Download Resume
                </a>
              </div>
            </FadeUp>
          </div>

          <Reveal direction="right" delay={0.1}>
            <HeroShowcase />
          </Reveal>
        </div>
      </section>

      {/* ── Current Focus ────────────────────────────────── */}
      <section className="section current-focus-band">
        <div className="container">
          <FadeUp>
            <p className="eyebrow" style={{ textAlign: "center", marginBottom: "28px" }}>
              Currently Exploring
            </p>
          </FadeUp>
          <div className="focus-pills">
            {currentFocus.map((item, i) => (
              <FadeUp key={item} delay={i * 0.06}>
                <span className="focus-pill" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                  <BrandIcon name={focusIconMap[item] ?? "code"} size={14} />
                  {item}
                </span>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Teaser ─────────────────────────────────── */}
      <section className="section about" id="home-about">
        <div className="container split-grid">
          <FadeUp>
            <div>
              <p className="eyebrow">About Me</p>
              <h2>
                Always learning. <span>Always building.</span>
              </h2>
              <p style={{ marginTop: "22px", color: "var(--text-muted)" }}>
                I am currently pursuing a Bachelor of Science in Computer Science while
                continuously improving my technical, analytical, and problem-solving abilities
                through academic projects, self-learning, and practical development experience.
              </p>
              <a className="text-link" href="#about">
                Learn More <span>{"→"}</span>
              </a>
            </div>
          </FadeUp>
          <div className="stats-grid">
            {homeStats.map(([value, label]) => (
              <FadeUp key={label}>
                <article className="stat-card">
                  <strong>{value}</strong>
                  <span>{label}</span>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Expertise Preview ────────────────────────────── */}
      <section className="section expertise-band" id="home-expertise">
        <div className="container section-heading">
          <FadeUp>
            <div>
              <p className="eyebrow">Stack</p>
              <h2>Core Expertise</h2>
            </div>
          </FadeUp>
          <a className="quiet-link" href="#expertise">
            Full Expertise →
          </a>
        </div>
        <div className="container expertise-row">
          {expertisePreview.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.07}>
              <article className="glass-card expertise-card">
                <span className="card-icon">
                  <BrandIcon name={expertiseIconMap[item.icon] ?? item.icon} size={28} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Projects Preview ─────────────────────────────── */}
      <section className="section" id="home-projects">
        <div className="container centered-heading">
          <FadeUp>
            <p className="eyebrow">Portfolio</p>
            <h2>Featured Projects</h2>
          </FadeUp>
        </div>
        <div className="container home-projects-grid">
          {projects.map((project, i) => {
            const theme = homeProjectThemes[i];
            return (
              <FadeUp key={project.slug} delay={i * 0.08}>
                <article className="glass-card home-project-card">
                  {/* Illustrated visual */}
                  <div className={`home-project-visual proj-visual-${i + 1}`} aria-hidden="true"
                    style={{ position: "relative", overflow: "hidden" }}>
                    <div style={{
                      position: "absolute", inset: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      pointerEvents: "none",
                    }}>
                      {theme.icon}
                    </div>
                    <div style={{
                      position: "absolute", inset: 0,
                      background: `radial-gradient(ellipse 60% 80% at 50% 50%, ${theme.accent}18 0%, transparent 70%)`,
                    }}/>
                    <span style={{
                      position: "absolute", top: 10, left: 12,
                      fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.08em",
                      color: theme.accent, opacity: 0.7,
                    }}>0{i + 1}</span>
                  </div>

                  <div className="home-project-body">
                    <p className="eyebrow">{project.status}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-cloud">
                      {project.stack.map((t) => (
                        <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <BrandIcon name={t} size={11} color={theme.accent} />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
        <div className="center-action">
          <a className="button button-secondary" href="#projects">
            View All Projects
          </a>
        </div>
      </section>

      {/* ── Journey Preview ──────────────────────────────── */}
      <section className="section journey" id="home-journey">
        <div className="container journey-grid">
          <FadeUp>
            <div className="journey-intro">
              <p className="eyebrow">Journey</p>
              <h2>
                The Path <span>Traveled</span>
              </h2>
              <p>From first lines of code to building real software systems.</p>
              <a className="text-link" href="#journey">
                Full Journey →
              </a>
            </div>
          </FadeUp>
          <ol className="timeline">
            {timelinePreview.map((item, index) => (
              <li
                key={item.period}
                style={{
                  opacity: 0,
                  animation: `fadeUp 0.55s ${0.1 + index * 0.12}s cubic-bezier(0.16,1,0.3,1) forwards`,
                }}
              >
                <span className="timeline-dot" />
                <p className="eyebrow">{item.period}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Contact CTA ──────────────────────────────────── */}
      <section className="section contact" id="home-contact">
        <div className="container">
          <FadeUp>
            <div className="contact-panel">
              <p className="eyebrow">Connect</p>
              <h2>
                Let&apos;s Build Something <span>Great Together.</span>
              </h2>
              <p>
                Interested in collaborating, discussing projects, or connecting professionally?
                Feel free to reach out.
              </p>
              <div className="action-row centered">
                <a className="button button-primary" href="#contact">
                  Get In Touch
                </a>
                <a
                  className="button button-secondary"
                  href="mailto:cedricklajato04@gmail.com"
                >
                  cedricklajato04@gmail.com
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}
