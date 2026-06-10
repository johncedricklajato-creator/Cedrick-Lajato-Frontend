import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { FadeUp } from "../../../shared/animations/FadeUp";
import { projectPrinciples, projects } from "../../../shared/constants/portfolio";
import { BrandIcon } from "../../../shared/components/BrandIcon/BrandIcon";

// ── Per-project illustration config ──────────────────────────────────────────
const projectThemes = [
  {
    // Payroll — green, spreadsheet icon + dollar/cog
    accent: "#22c55e",
    icon: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" aria-hidden="true">
        {/* table rows */}
        <rect x="10" y="12" width="60" height="6" rx="2" fill="#22c55e" opacity="0.9"/>
        <rect x="10" y="23" width="60" height="5" rx="2" fill="#22c55e" opacity="0.4"/>
        <rect x="10" y="32" width="60" height="5" rx="2" fill="#22c55e" opacity="0.3"/>
        <rect x="10" y="41" width="60" height="5" rx="2" fill="#22c55e" opacity="0.25"/>
        {/* col dividers */}
        <rect x="30" y="12" width="1" height="34" fill="#22c55e" opacity="0.3"/>
        <rect x="50" y="12" width="1" height="34" fill="#22c55e" opacity="0.3"/>
        {/* dollar sign */}
        <text x="39" y="68" textAnchor="middle" fontSize="22" fontWeight="800" fill="#22c55e" opacity="0.85">$</text>
      </svg>
    ),
    label: "Payroll System",
    sublabel: "C# · .NET · WinForms",
  },
  {
    // Attendance — blue, clock face
    accent: "#63b3ed",
    icon: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" aria-hidden="true">
        <circle cx="40" cy="38" r="26" stroke="#63b3ed" strokeWidth="3" opacity="0.8"/>
        <circle cx="40" cy="38" r="3" fill="#63b3ed" opacity="0.9"/>
        {/* clock hands */}
        <line x1="40" y1="38" x2="40" y2="18" stroke="#63b3ed" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
        <line x1="40" y1="38" x2="55" y2="46" stroke="#63b3ed" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
        {/* tick marks */}
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
          const r = (deg * Math.PI) / 180;
          const x1 = 40 + 22 * Math.sin(r);
          const y1 = 38 - 22 * Math.cos(r);
          const x2 = 40 + 24 * Math.sin(r);
          const y2 = 38 - 24 * Math.cos(r);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#63b3ed" strokeWidth={i % 3 === 0 ? 2 : 1} opacity="0.5"/>;
        })}
        {/* checkmark badge */}
        <circle cx="58" cy="62" r="10" fill="#0f172a" stroke="#63b3ed" strokeWidth="1.5"/>
        <polyline points="53,62 57,66 63,58" stroke="#63b3ed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    label: "Attendance System",
    sublabel: "Java · NetBeans · MySQL",
  },
  {
    // Event Registration — purple, calendar + ticket
    accent: "#a78bfa",
    icon: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" aria-hidden="true">
        {/* calendar */}
        <rect x="10" y="18" width="60" height="48" rx="6" stroke="#a78bfa" strokeWidth="2" opacity="0.8"/>
        <rect x="10" y="18" width="60" height="16" rx="6" fill="#a78bfa" opacity="0.25"/>
        <line x1="10" y1="34" x2="70" y2="34" stroke="#a78bfa" strokeWidth="1.5" opacity="0.4"/>
        {/* pin lines */}
        <line x1="26" y1="12" x2="26" y2="24" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
        <line x1="54" y1="12" x2="54" y2="24" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
        {/* day dots */}
        {[[22,44],[32,44],[42,44],[52,44],[62,44],[22,54],[32,54],[42,54]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#a78bfa" opacity={i === 3 ? "0.9" : "0.35"}/>
        ))}
        {/* star on active day */}
        <text x="41" y="56" textAnchor="middle" fontSize="9" fill="#a78bfa" opacity="0.9">★</text>
      </svg>
    ),
    label: "Event Registration",
    sublabel: "Java · NetBeans · MySQL",
  },
  {
    // Emergency — red, alert shield + location pin
    accent: "#f87171",
    icon: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" aria-hidden="true">
        {/* shield */}
        <path d="M40 8 L68 20 L68 42 C68 57 40 72 40 72 C40 72 12 57 12 42 L12 20 Z"
              stroke="#f87171" strokeWidth="2.5" fill="#f87171" fillOpacity="0.1" opacity="0.9"/>
        {/* exclamation */}
        <rect x="37.5" y="24" width="5" height="20" rx="2.5" fill="#f87171" opacity="0.9"/>
        <circle cx="40" cy="52" r="3" fill="#f87171" opacity="0.9"/>
        {/* pulse rings */}
        <circle cx="40" cy="40" r="34" stroke="#f87171" strokeWidth="1" opacity="0.15"/>
        <circle cx="40" cy="40" r="38" stroke="#f87171" strokeWidth="0.5" opacity="0.08"/>
      </svg>
    ),
    label: "Emergency App",
    sublabel: "Flutter · Dart · Supabase",
  },
];

// ── Background class per project ─────────────────────────────────────────────
const visualClasses = [
  "payroll-photo",
  "attendance-photo",
  "event-photo",
  "emergency-photo",
];

// Typed cubic-bezier tuples for Framer Motion v12
const SPRING_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const FAST_EASE:   [number, number, number, number] = [0.4, 0, 1, 1];

// ── Animation variants ────────────────────────────────────────────────────────
const cardVariants: Variants = {
  collapsed: {
    height: 300,
    transition: { type: "spring", stiffness: 280, damping: 32, mass: 0.9 },
  },
  expanded: {
    height: 480,
    transition: { type: "spring", stiffness: 260, damping: 30, mass: 0.9 },
  },
};

const defaultContentVariants: Variants = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: SPRING_EASE },
  },
  hidden: {
    opacity: 0,
    y: 6,
    transition: { duration: 0.18, ease: FAST_EASE },
  },
};

const expandedContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15 },
  },
};

const expandedItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: SPRING_EASE },
  },
};

// ── Project Card ──────────────────────────────────────────────────────────────
interface CardProps {
  project: typeof projects[number];
  visualClass: string;
  theme: typeof projectThemes[number];
  index: number;
  isHovered: boolean;
  anyHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onTouchTap: () => void;
}

function ProjectCard({
  project,
  visualClass,
  theme,
  index,
  isHovered,
  anyHovered,
  onMouseEnter,
  onMouseLeave,
  onTouchTap,
}: CardProps) {
  return (
    <motion.article
      className={`pgrid-card pgrid-card--motion${isHovered ? " pgrid-card--hovered" : ""}${anyHovered && !isHovered ? " pgrid-card--dimmed" : ""}`}
      tabIndex={0}
      aria-label={project.title}
      aria-expanded={isHovered}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onMouseEnter}
      onBlur={onMouseLeave}
      onClick={onTouchTap}
      variants={cardVariants}
      animate={isHovered ? "expanded" : "collapsed"}
      initial="collapsed"
    >
      {/* Background visual */}
      <div className={`pgrid-bg ${visualClass}`} aria-hidden="true" />

      {/* SVG illustration centred in the card */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 1,
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.15 : 0.7,
        }}
      >
        {theme.icon}
      </div>

      {/* Dark gradient overlay */}
      <div className="pgrid-gradient" aria-hidden="true" />

      {/* ── Collapsed: title + short desc — hidden when expanded ── */}
      {!isHovered && (
        <div className="pgrid-default" aria-hidden={false}>
          <span className="pgrid-num">0{index + 1}</span>
          <h3 className="pgrid-card-title">{project.title}</h3>
          {/* Tech pill row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {project.stack.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "3px 9px",
                  borderRadius: 6,
                  background: "rgba(255,255,255,0.08)",
                  border: `1px solid ${theme.accent}33`,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: theme.accent,
                }}
              >
                <BrandIcon name={tag} size={11} color={theme.accent} />
                {tag}
              </span>
            ))}
          </div>
          <p style={{ marginTop: 12, fontSize: "0.72rem", color: "var(--primary)", opacity: 0.7, fontWeight: 600 }}>
            Tap to view details
          </p>
        </div>
      )}

      {/* ── Expanded: full project info, shown on hover/tap ── */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="pgrid-expanded pgrid-expanded--motion"
            variants={expandedContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Status · Year */}
            <motion.p className="pgrid-exp-eyebrow" variants={expandedItemVariants}>
              {project.status.toUpperCase()} · {project.year}
            </motion.p>

            {/* Title */}
            <motion.h3 className="pgrid-exp-title" variants={expandedItemVariants}>
              {project.title}
            </motion.h3>

            {/* Description */}
            <motion.p className="pgrid-exp-desc" variants={expandedItemVariants}>
              {project.description}
            </motion.p>

            {/* Key Features */}
            <motion.ul className="pgrid-exp-features" variants={expandedItemVariants}>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </motion.ul>

            {/* Stack Tags with brand icons */}
            <motion.div className="pgrid-exp-tags" variants={expandedItemVariants}>
              {project.stack.map((tag) => (
                <span key={tag} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <BrandIcon name={tag} size={13} />
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.a
              className="button button-primary pgrid-exp-cta"
              href="#contact"
              variants={expandedItemVariants}
            >
              Inquire About This Project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function ProjectsPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Detect touch device
  const isTouchDevice = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  const handleCardInteract = (index: number) => {
    if (isTouchDevice()) {
      // Tap to toggle on mobile
      setHoveredIndex((prev) => (prev === index ? null : index));
    }
  };

  return (
    <div className="page-shell">

      {/* Hero */}
      <section className="section page-hero">
        <div className="container">
          <FadeUp>
            <p className="eyebrow pill">My Projects</p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1>
              Featured <span>Projects</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.14}>
            <p>
              Software solutions built through academic study, self-learning, and hands-on
              development. Each project represents a real problem solved.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── 2×2 Hover-Expand Grid ────────────────────────────────────────── */}
      <section className="section pgrid-section">
        <div className="container">
          <div className="pgrid-track pgrid-track--motion">
            {projects.map((project, i) => (
              <FadeUp key={project.slug} delay={i * 0.07} className="pgrid-fadewrap">
                <ProjectCard
                  project={project}
                  visualClass={visualClasses[i]}
                  theme={projectThemes[i]}
                  index={i}
                  isHovered={hoveredIndex === i}
                  anyHovered={hoveredIndex !== null}
                  onMouseEnter={() => !isTouchDevice() && setHoveredIndex(i)}
                  onMouseLeave={() => !isTouchDevice() && setHoveredIndex(null)}
                  onTouchTap={() => handleCardInteract(i)}
                />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section philosophy">
        <div className="container centered-heading">
          <FadeUp>
            <p className="eyebrow">Principles</p>
            <h2>Project Philosophy</h2>
          </FadeUp>
        </div>
        <div className="container principle-grid">
          {projectPrinciples.map(([title, description], i) => (
            <FadeUp key={title} delay={i * 0.08}>
              <article className="glass-card" style={{ padding: "34px" }}>
                <h3>{title}</h3>
                <p style={{ marginTop: "12px", color: "var(--text-muted)" }}>{description}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container page-cta">
          <FadeUp>
            <h2>Interested in Collaborating?</h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p>I am open to new challenges, academic collaborations, and learning opportunities.</p>
          </FadeUp>
          <FadeUp delay={0.14}>
            <a className="button button-primary" href="#contact">
              Get In Touch
            </a>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}
