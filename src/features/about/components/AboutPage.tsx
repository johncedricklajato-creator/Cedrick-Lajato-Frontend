import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { aboutMetrics, foundations, vision } from "../../../shared/constants/portfolio";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// ── Shared styles ─────────────────────────────────────────────────────────────

const glassCard: CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 14,
  transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
};

// ── Metric icon map ───────────────────────────────────────────────────────────

const iconMap: Record<string, string> = {
  school:        "school",
  terminal:      "terminal",
  rocket:        "rocket_launch",
  "rocket_launch": "rocket_launch",
  award:         "military_tech",
  military_tech: "military_tech",
};

function resolveIcon(name: string): string {
  return iconMap[name] ?? name;
}

// ── FadeUp ────────────────────────────────────────────────────────────────────

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ── Portrait ──────────────────────────────────────────────────────────────────

function PortraitCard() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 400, marginInline: "auto" }}>

      {/* Deep green radial glow behind the card */}
      <div aria-hidden="true" style={{
        position: "absolute",
        inset: "-10% -15%",
        zIndex: 0,
        borderRadius: 999,
        background: "radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.22) 0%, transparent 70%)",
        filter: "blur(48px)",
        animation: "showcase-breathe 6s ease-in-out infinite",
      }} />

      {/* Corner accent lines — top-left */}
      <div aria-hidden="true" style={{
        position: "absolute", top: -2, left: -2,
        width: 48, height: 48,
        borderTop: "2px solid #22c55e",
        borderLeft: "2px solid #22c55e",
        borderRadius: "12px 0 0 0",
        zIndex: 3,
        pointerEvents: "none",
      }} />
      {/* Corner accent lines — bottom-right */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: -2, right: -2,
        width: 48, height: 48,
        borderBottom: "2px solid #22c55e",
        borderRight: "2px solid #22c55e",
        borderRadius: "0 0 12px 0",
        zIndex: 3,
        pointerEvents: "none",
      }} />

      {/* Card frame */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "relative",
          zIndex: 1,
          borderRadius: 16,
          overflow: "hidden",
          background: "#000000",
          boxShadow: "0 0 0 1px rgba(34,197,94,0.15), 0 24px 64px -16px rgba(0,0,0,0.7), 0 0 40px -8px rgba(34,197,94,0.12)",
        }}
      >
        {/* Image */}
        <img
          src={`${base}/profile_shades.jpg`}
          alt="Professional portrait of Cennsei"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
          style={{
            width: "100%",
            display: "block",
            objectFit: "cover",
            objectPosition: "center 10%",
            aspectRatio: "3 / 4",
            WebkitMaskImage: "linear-gradient(to bottom, #000 0% 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 0% 78%, transparent 100%)",
          }}
        />

        {/* Subtle inner top highlight */}
        <div aria-hidden="true" style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: 120,
          background: "linear-gradient(to bottom, rgba(34,197,94,0.06) 0%, transparent 100%)",
          pointerEvents: "none",
        }} />
      </motion.div>

      {/* Floating status badge */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          bottom: 28,
          left: -16,
          zIndex: 4,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(10,15,10,0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(34,197,94,0.25)",
          borderRadius: 999,
          padding: "8px 16px 8px 10px",
          boxShadow: "0 8px 24px -6px rgba(0,0,0,0.5)",
        }}
      >
        {/* Pulsing green dot */}
        <span style={{ position: "relative", width: 10, height: 10, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            style={{
              position: "absolute",
              width: 10, height: 10,
              borderRadius: "50%",
              background: "rgba(34,197,94,0.4)",
              display: "block",
            }}
          />
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "block", position: "relative" }} />
        </span>
        <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#e2e2e8", whiteSpace: "nowrap" }}>
          Open to opportunities
        </span>
      </motion.div>

      {/* Floating tech badge — top right */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: 24,
          right: -14,
          zIndex: 4,
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(10,15,10,0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: 10,
          padding: "8px 12px",
          boxShadow: "0 8px 24px -6px rgba(0,0,0,0.5)",
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#22c55e" }}>code</span>
        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#f8fafc" }}>CS Student</span>
      </motion.div>

    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function AboutPage() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>

      {/* Atmospheric glow */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-5%", "5%", "-5%"], y: ["-5%", "5%", "-5%"], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", top: "-10%", left: "-10%",
          width: "120%", height: "60%",
          background: "radial-gradient(circle at 30% 30%, rgba(34,197,94,0.07) 0%, transparent 55%)",
          filter: "blur(80px)", pointerEvents: "none", zIndex: 0,
        }}
      />

      {/* ── Hero ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "48px 24px 32px", maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 40, alignItems: "center" }}>

          {/* Copy */}
          <div>
            <FadeUp>
              <p style={{ color: "#22c55e", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>
                The Architect
              </p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", margin: "0 0 18px", color: "#f8fafc" }}>
                Cennsei: Bridging Logic and Creativity.
              </h1>
            </FadeUp>
            <FadeUp delay={0.14}>
              <blockquote style={{
                borderLeft: "4px solid #22c55e",
                background: "linear-gradient(90deg, rgba(34,197,94,0.1) 0%, transparent 100%)",
                padding: "16px 20px",
                borderRadius: "0 10px 10px 0",
                margin: "0 0 20px",
                fontStyle: "italic",
                fontSize: "1rem",
                color: "#e2e2e8",
                lineHeight: 1.7,
              }}>
                "I am a software designer and computer science student focused on building
                high-performance systems with aesthetic precision. Code is not just
                functional — it's a medium for craftsmanship."
              </blockquote>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p style={{ fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.7, margin: "0 0 10px" }}>
                Over the past few years, I've dedicated myself to the intersection of robust
                backend engineering and human-centric design. My work is defined by a commitment
                to efficiency, scalability, and a relentless pursuit of technical excellence.
              </p>
            </FadeUp>
            <FadeUp delay={0.26}>
              <p style={{ fontSize: "0.9rem", color: "#607060", lineHeight: 1.7, margin: "0 0 24px" }}>
                Currently pursuing a Bachelor of Science in Computer Science while continuously
                improving through academic projects, self-learning, and practical development.
              </p>
            </FadeUp>

            {/* Download CV */}
            <FadeUp delay={0.32}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <motion.a
                  href="/cennsei-resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, boxShadow: "0 8px 24px -6px rgba(34,197,94,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "#22c55e", color: "#001a0a",
                    fontWeight: 700, fontSize: "0.88rem",
                    padding: "11px 22px", borderRadius: 999,
                    textDecoration: "none", transition: "box-shadow 0.3s ease",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>download</span>
                  Download CV
                </motion.a>
                <motion.a
                  href="mailto:cedricklajato04@gmail.com"
                  whileHover={{ scale: 1.04, borderColor: "rgba(34,197,94,0.6)" }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#e2e2e8",
                    fontWeight: 600, fontSize: "0.88rem",
                    padding: "11px 22px", borderRadius: 999,
                    textDecoration: "none", transition: "border-color 0.3s ease",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>alternate_email</span>
                  Get in Touch
                </motion.a>
              </div>
            </FadeUp>
          </div>

          {/* Portrait */}
          <FadeUp delay={0.12}>
            <div style={{ padding: "16px 24px" }}>
              <PortraitCard />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Stats grid ── */}
      <section style={{ padding: "0 24px 32px", maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {aboutMetrics.map(([icon, value, label], i) => (
            <FadeUp key={label} delay={i * 0.07}>
              <motion.div
                style={{ ...glassCard, padding: "24px 20px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
                whileHover={{ borderColor: "rgba(34,197,94,0.45)", boxShadow: "0 10px 28px -10px rgba(34,197,94,0.2)", y: -4 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: "rgba(34,197,94,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 12, color: "#22c55e",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: 22 }}>
                    {resolveIcon(icon)}
                  </span>
                </motion.div>
                <strong style={{ fontSize: "1.6rem", fontWeight: 800, color: "#f8fafc", lineHeight: 1.1, display: "block", marginBottom: 4 }}>
                  {value}
                </strong>
                <p style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", margin: 0 }}>
                  {label}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Academic Panel ── */}
      <section style={{ padding: "0 24px 32px", maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto" }}>
        <FadeUp>
          <div style={{
            background: "#1a1c20",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 20,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          }}>
            {/* Copy side */}
            <div style={{ padding: "36px 36px" }}>
              <p style={{ color: "#22c55e", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
                Foundations
              </p>
              <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, margin: "0 0 14px", color: "#f8fafc" }}>
                Academic Excellence
              </h2>
              <p style={{ fontSize: "0.88rem", color: "#94a3b8", lineHeight: 1.7, margin: "0 0 22px" }}>
                Currently a 3rd year Computer Science student. My academic focus lies in the
                core principles of computation — deep understanding of low-level systems is
                essential for creating high-level innovations.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {foundations.map(([title, description], i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.09 }}
                    style={{ display: "flex", alignItems: "flex-start", gap: 12, cursor: "default" }}
                  >
                    <span className="material-symbols-outlined" style={{ color: "#22c55e", fontSize: 20, marginTop: 2, flexShrink: 0 }}>
                      check_circle
                    </span>
                    <div>
                      <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#f8fafc", margin: "0 0 2px" }}>{title}</h4>
                      <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>{description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Academic Excellence illustration */}
            <div style={{
              position: "relative", minHeight: 280, overflow: "hidden",
              background: "linear-gradient(135deg, #060a07 0%, #0a1a0c 52%, #060a07 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {/* grid lines */}
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: `
                  repeating-linear-gradient(0deg,   transparent 0, transparent 31px, rgba(34,197,94,0.06) 31px, rgba(34,197,94,0.06) 32px),
                  repeating-linear-gradient(90deg,  transparent 0, transparent 31px, rgba(34,197,94,0.06) 31px, rgba(34,197,94,0.06) 32px)
                `,
              }}/>
              {/* ambient glow */}
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: "radial-gradient(ellipse 70% 60% at 55% 45%, rgba(34,197,94,0.13) 0%, transparent 70%)",
              }}/>
              {/* left-edge fade so it blends into the copy side */}
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: "linear-gradient(to right, #1a1c20 0%, rgba(26,28,32,0.15) 35%, transparent 100%)",
              }}/>

              {/* ── Main SVG illustration ── */}
              <svg
                viewBox="0 0 340 260"
                width="100%"
                height="100%"
                aria-hidden="true"
                style={{ position: "absolute", inset: 0 }}
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="acad-green" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4ade80"/>
                    <stop offset="100%" stopColor="#22c55e"/>
                  </linearGradient>
                  <linearGradient id="acad-dark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1a2e1c"/>
                    <stop offset="100%" stopColor="#0f1a10"/>
                  </linearGradient>
                  <filter id="acad-glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                </defs>

                {/* ── Mortar board / graduation cap ── */}
                {/* board top */}
                <polygon points="170,52 230,76 170,100 110,76" fill="url(#acad-green)" opacity="0.95" filter="url(#acad-glow)"/>
                {/* cap crown */}
                <rect x="154" y="76" width="32" height="28" rx="3" fill="url(#acad-dark)" stroke="#22c55e" strokeWidth="1.5" opacity="0.95"/>
                {/* tassel string */}
                <line x1="230" y1="76" x2="230" y2="110" stroke="#4ade80" strokeWidth="2" strokeDasharray="3,3" opacity="0.7"/>
                <circle cx="230" cy="114" r="5" fill="#4ade80" opacity="0.85"/>
                {/* tassel tufts */}
                <line x1="226" y1="114" x2="222" y2="126" stroke="#4ade80" strokeWidth="1.5" opacity="0.6"/>
                <line x1="230" y1="114" x2="230" y2="128" stroke="#4ade80" strokeWidth="1.5" opacity="0.6"/>
                <line x1="234" y1="114" x2="238" y2="126" stroke="#4ade80" strokeWidth="1.5" opacity="0.6"/>

                {/* ── Open book ── */}
                {/* spine */}
                <rect x="127" y="135" width="6" height="60" rx="3" fill="#22c55e" opacity="0.85"/>
                {/* left page */}
                <path d="M131 137 Q110 142 108 192 L131 192 Z" fill="url(#acad-dark)" stroke="#22c55e" strokeWidth="1.2" opacity="0.9"/>
                {/* right page */}
                <path d="M133 137 Q154 142 156 192 L133 192 Z" fill="url(#acad-dark)" stroke="#22c55e" strokeWidth="1.2" opacity="0.9"/>
                {/* left page lines */}
                <line x1="113" y1="152" x2="129" y2="151" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="112" y1="160" x2="129" y2="159" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="111" y1="168" x2="129" y2="167" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="111" y1="176" x2="129" y2="175" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                {/* right page lines */}
                <line x1="135" y1="151" x2="151" y2="152" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="135" y1="159" x2="152" y2="160" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="135" y1="167" x2="152" y2="168" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>
                <line x1="135" y1="175" x2="152" y2="176" stroke="#22c55e" strokeWidth="1" opacity="0.3"/>

                {/* ── Diploma scroll ── */}
                <rect x="174" y="138" width="68" height="48" rx="5" fill="url(#acad-dark)" stroke="#22c55e" strokeWidth="1.5" opacity="0.9"/>
                {/* scroll roll left */}
                <ellipse cx="174" cy="162" rx="5" ry="24" fill="#0f1a10" stroke="#22c55e" strokeWidth="1.2" opacity="0.9"/>
                {/* scroll roll right */}
                <ellipse cx="242" cy="162" rx="5" ry="24" fill="#0f1a10" stroke="#22c55e" strokeWidth="1.2" opacity="0.9"/>
                {/* diploma text lines */}
                <line x1="184" y1="148" x2="232" y2="148" stroke="#4ade80" strokeWidth="1.5" opacity="0.5"/>
                <line x1="188" y1="156" x2="228" y2="156" stroke="#22c55e" strokeWidth="1" opacity="0.35"/>
                <line x1="188" y1="163" x2="228" y2="163" stroke="#22c55e" strokeWidth="1" opacity="0.35"/>
                <line x1="188" y1="170" x2="228" y2="170" stroke="#22c55e" strokeWidth="1" opacity="0.35"/>
                {/* seal */}
                <circle cx="208" cy="180" r="9" fill="none" stroke="#4ade80" strokeWidth="1.5" opacity="0.7"/>
                <circle cx="208" cy="180" r="5" fill="#22c55e" opacity="0.6"/>
                {/* star in seal */}
                <text x="208" y="184" textAnchor="middle" fontSize="7" fill="#060a07" fontWeight="800" opacity="0.9">★</text>

                {/* ── Code snippet floating top-left ── */}
                <rect x="62" y="62" width="88" height="52" rx="8" fill="#0d1710" stroke="#22c55e" strokeWidth="1" opacity="0.8"/>
                {/* window dots */}
                <circle cx="74" cy="74" r="3.5" fill="#f87171" opacity="0.7"/>
                <circle cx="84" cy="74" r="3.5" fill="#fbbf24" opacity="0.7"/>
                <circle cx="94" cy="74" r="3.5" fill="#4ade80" opacity="0.7"/>
                {/* code lines */}
                <rect x="70" y="83" width="34" height="4" rx="2" fill="#22c55e" opacity="0.6"/>
                <rect x="70" y="91" width="52" height="4" rx="2" fill="#4ade80" opacity="0.35"/>
                <rect x="70" y="99" width="42" height="4" rx="2" fill="#22c55e" opacity="0.25"/>
                {/* cursor blink */}
                <rect x="106" y="83" width="3" height="8" rx="1" fill="#4ade80" opacity="0.9"/>

                {/* ── Star burst top-right ── */}
                {[0,45,90,135,180,225,270,315].map((deg, i) => {
                  const r = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={274 + 8 * Math.sin(r)}
                      y1={72 - 8 * Math.cos(r)}
                      x2={274 + 18 * Math.sin(r)}
                      y2={72 - 18 * Math.cos(r)}
                      stroke="#4ade80"
                      strokeWidth="1.5"
                      opacity="0.5"
                    />
                  );
                })}
                <circle cx="274" cy="72" r="6" fill="#22c55e" opacity="0.85"/>

                {/* ── GPA badge ── */}
                <rect x="256" y="140" width="60" height="36" rx="10" fill="#0d1710" stroke="#22c55e" strokeWidth="1.5" opacity="0.9"/>
                <text x="286" y="153" textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8" letterSpacing="1" opacity="0.8">GPA</text>
                <text x="286" y="168" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4ade80" opacity="0.95">4.0</text>

                {/* ── University building silhouette at bottom ── */}
                {/* base */}
                <rect x="80" y="210" width="180" height="38" rx="0" fill="#0d1710" stroke="#22c55e" strokeWidth="0.8" opacity="0.5"/>
                {/* pillars */}
                {[98,122,146,170,194,218].map((x,i) => (
                  <rect key={i} x={x} y="195" width="8" height="18" fill="#0d1710" stroke="#22c55e" strokeWidth="0.8" opacity="0.5"/>
                ))}
                {/* pediment / triangle top */}
                <polygon points="130,178 210,178 170,158" fill="#0d1710" stroke="#22c55e" strokeWidth="1" opacity="0.55"/>
                {/* central dome/tower */}
                <rect x="160" y="168" width="20" height="12" fill="#0d1710" stroke="#22c55e" strokeWidth="0.8" opacity="0.5"/>
                {/* flag on tower */}
                <line x1="170" y1="158" x2="170" y2="144" stroke="#4ade80" strokeWidth="1.5" opacity="0.6"/>
                <polygon points="170,144 182,148 170,152" fill="#4ade80" opacity="0.7"/>
              </svg>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ── Vision / Career Goals ── */}
      <section style={{ padding: "0 24px 32px", maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <p style={{ color: "#22c55e", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
              Trajectory
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, margin: 0, color: "#f8fafc" }}>
              The Vision of a Developer
            </h2>
          </div>
        </FadeUp>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 16 }}>
          {vision.map((item, i) => (
            <FadeUp key={item.number} delay={i * 0.08}>
              <motion.div
                style={{ ...glassCard, padding: "28px 26px", height: "100%" }}
                whileHover={{ borderColor: "rgba(34,197,94,0.4)", background: "rgba(255,255,255,0.05)", y: -4 }}
              >
                <motion.div
                  initial={{ color: "rgba(34,197,94,0.25)" }}
                  whileHover={{ color: "#22c55e" }}
                  transition={{ duration: 0.3 }}
                  style={{ fontSize: "2.8rem", fontWeight: 900, lineHeight: 1, marginBottom: 14 }}
                >
                  {item.number}
                </motion.div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#f8fafc", margin: "0 0 10px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.65, margin: 0 }}>
                  {item.description}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "0 24px 48px", maxWidth: "min(1280px, calc(100vw - 48px))", margin: "0 auto" }}>
        <FadeUp delay={0.04}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            style={{
              ...glassCard,
              padding: "40px 32px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              background: "radial-gradient(circle at 50% 0, rgba(34,197,94,0.1), transparent 24rem), rgba(255,255,255,0.03)",
            }}
          >
            {/* Top-right glow blob */}
            <div style={{
              position: "absolute", top: 0, right: 0,
              width: 280, height: 280,
              background: "rgba(34,197,94,0.05)",
              filter: "blur(80px)",
              transform: "translate(40%, -40%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }} />
            <h2 style={{ fontSize: "clamp(1.6rem,4vw,2.4rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 10px", color: "#f8fafc", position: "relative" }}>
              Curious about the stack?
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#94a3b8", maxWidth: 440, margin: "0 auto 22px", lineHeight: 1.6, position: "relative" }}>
              Dive into the technical details of the frameworks, languages, and tools
              I use to bring these ideas to life.
            </p>
            <motion.a
              href="#expertise"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#22c55e", color: "#001a0a",
                fontWeight: 700, fontSize: "0.9rem",
                padding: "12px 28px", borderRadius: 999,
                textDecoration: "none", position: "relative",
              }}
            >
              View My Expertise
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </motion.a>
          </motion.div>
        </FadeUp>
      </section>

    </div>
  );
}
