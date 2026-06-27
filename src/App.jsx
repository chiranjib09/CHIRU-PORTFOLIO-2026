import React, { useState, useEffect, useRef } from "react";
import {
  Linkedin,
  Instagram,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Phone,
} from "lucide-react";
import PROFILE_IMG from "./assets/profile.png";

/* ----------------------------------------------------------------
   TOKENS — paper ivory + ink + indigo (Assam textile dye) + muga gold
------------------------------------------------------------------- */
const palette = {
  paper: "#F6F1E7",
  paperDeep: "#EFE7D8",
  ink: "#1B1A17",
  inkSoft: "#56524A",
  indigo: "#2B3A55",
  indigoDeep: "#1A2436",
  gold: "#C0922F",
  goldSoft: "#E4C77E",
  line: "#776846",
  rust: "#A8512E",
};

const fontLinks = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

    .cd-root {
      --paper: ${palette.paper};
      --paper-deep: ${palette.paperDeep};
      --ink: ${palette.ink};
      --ink-soft: ${palette.inkSoft};
      --indigo: ${palette.indigo};
      --indigo-deep: ${palette.indigoDeep};
      --gold: ${palette.gold};
      --gold-soft: ${palette.goldSoft};
      --line: ${palette.line};
      --rust: ${palette.rust};
      font-family: 'Inter', sans-serif;
      background: var(--paper);
      color: var(--ink);
      position: relative;
      overflow-x: hidden;
      perspective: 1400px;
    }
    .cd-root * { box-sizing: border-box; }
    .cd-serif { font-family: 'Fraunces', serif; }
    .cd-mono { font-family: 'JetBrains Mono', monospace; }
    .cd-root a { color: inherit; text-decoration: none; }

    .weave-rule {
      width: 100%;
      height: 10px;
      background-image: repeating-linear-gradient(
        45deg,
        var(--line) 0px, var(--line) 1.5px,
        transparent 1.5px, transparent 9px
      );
      opacity: 0.55;
    }

    .cd-section { padding: 88px 8vw; position: relative; }
    @media (max-width: 760px) { .cd-section { padding: 56px 6vw; } }

    .eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--indigo);
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 22px;
    }
    .eyebrow::before { content: ''; width: 22px; height: 1px; background: var(--gold); }

    .cd-link-underline { position: relative; display: inline-block; }
    .cd-link-underline::after {
      content: '';
      position: absolute;
      left: 0; right: 0; bottom: -3px;
      height: 1px;
      background: currentColor;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.35s ease;
    }
    .cd-link-underline:hover::after { transform: scaleX(1); }

    .fade-up {
      opacity: 0;
      transform: translateY(28px) rotateX(6deg);
      transition: opacity 0.8s cubic-bezier(.2,.7,.2,1), transform 0.8s cubic-bezier(.2,.7,.2,1);
      transform-style: preserve-3d;
    }
    .fade-up.visible { opacity: 1; transform: translateY(0) rotateX(0deg); }

    .skill-tag {
      border: 1px solid var(--line);
      background: var(--paper);
      padding: 7px 14px;
      border-radius: 100px;
      font-size: 13.5px;
      color: var(--ink-soft);
      transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
      white-space: nowrap;
      display: inline-block;
    }
    .skill-tag:hover {
      border-color: var(--gold);
      color: var(--ink);
      transform: translateY(-3px) scale(1.04);
      box-shadow: 0 10px 18px -10px rgba(192,146,47,0.5);
    }

    .exp-row {
      display: grid;
      grid-template-columns: 160px 1fr;
      gap: 28px;
      padding: 30px 0;
      border-top: 1px solid var(--line);
      transition: background 0.25s ease, padding-left 0.3s ease;
    }
    .exp-row:hover { padding-left: 8px; background: rgba(192,146,47,0.05); }
    @media (max-width: 760px) { .exp-row { grid-template-columns: 1fr; gap: 8px; } }

    .proj-card {
      border: 1px solid var(--line);
      background: var(--paper);
      transition: transform 0.35s cubic-bezier(.2,.7,.3,1), box-shadow 0.35s ease, border-color 0.35s ease;
      transform-style: preserve-3d;
    }
    .proj-card:hover {
      transform: translateY(-6px) rotateX(2deg) rotateY(-1deg);
      box-shadow: 0 26px 50px -24px rgba(27,26,23,0.4);
      border-color: var(--gold);
    }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 9px;
      background: var(--ink); color: var(--paper);
      padding: 13px 26px; border-radius: 100px;
      font-size: 14.5px; font-weight: 600; border: none; cursor: pointer;
      transition: background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
    }
    .btn-primary:hover { background: var(--indigo); transform: translateY(-3px); box-shadow: 0 14px 24px -12px rgba(43,58,85,0.5); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 9px;
      background: transparent; color: var(--ink);
      padding: 13px 24px; border-radius: 100px;
      font-size: 14.5px; font-weight: 600; border: 1px solid var(--ink); cursor: pointer;
      transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
    }
    .btn-ghost:hover { background: var(--ink); color: var(--paper); transform: translateY(-3px); }

    .nav-link {
      font-size: 13.5px; font-weight: 500; color: var(--ink-soft); cursor: pointer;
      transition: color 0.2s ease; position: relative;
    }
    .nav-link:hover { color: var(--ink); }

    .mudra-stage {
      width: 11px; height: 11px; border-radius: 50%;
      background: var(--paper-deep); border: 1.5px solid var(--line);
      flex-shrink: 0; transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
    }
    .mudra-stage.active { background: var(--gold); border-color: var(--gold); box-shadow: 0 0 0 5px rgba(192,146,47,0.18); }

    .blob-grain {
      position: absolute; inset: 0; pointer-events: none; opacity: 0.05;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .scroll-indicator { width: 1px; height: 46px; background: linear-gradient(to bottom, var(--ink), transparent); animation: scrollPulse 2s ease-in-out infinite; }
    @keyframes scrollPulse { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }

    /* ---- 3D kinetic name ---- */
    .name-3d-wrap { perspective: 1000px; }
    .name-line {
      display: block;
      transform-style: preserve-3d;
      cursor: default;
    }
    .name-char {
      display: inline-block;
      transform-style: preserve-3d;
      transition: transform 0.45s cubic-bezier(.2,.8,.2,1), color 0.45s ease, text-shadow 0.3s ease;
      will-change: transform;
    }
    .name-line:hover .name-char {
      animation: charPop 0.6s cubic-bezier(.3,1.5,.4,1) forwards;
    }
    @keyframes charPop {
      0% { transform: translateZ(0) rotateY(0deg) translateY(0); }
      40% { transform: translateZ(38px) rotateY(-8deg) translateY(-10px); color: var(--gold); }
      100% { transform: translateZ(0) rotateY(0deg) translateY(0); }
    }

    /* ---- photo card 3D tilt ---- */
    .photo-stage {
      perspective: 1200px;
    }
    .photo-card {
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.25s ease-out;
      will-change: transform;
    }
    .photo-frame {
      position: relative;
      border-radius: 6px;
      overflow: hidden;
      transform-style: preserve-3d;
    }
    .photo-frame img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: translateZ(0);
    }
    .photo-glow {
      position: absolute;
      inset: -6%;
      background: radial-gradient(circle at 50% 30%, rgba(192,146,47,0.35), transparent 65%);
      filter: blur(30px);
      z-index: -1;
      transform: translateZ(-60px);
    }
    .photo-tag {
      position: absolute;
      background: var(--ink);
      color: var(--paper);
      font-family: 'JetBrains Mono', monospace;
      font-size: 11.5px;
      letter-spacing: 0.06em;
      padding: 8px 14px;
      border-radius: 100px;
      transform: translateZ(50px);
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 14px 30px -10px rgba(0,0,0,0.4);
    }
    .photo-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); animation: dotPulse 1.8s ease-in-out infinite; }
    @keyframes dotPulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.7); } }

    .ornament-ring {
      position: absolute;
      border: 1px dashed var(--line);
      border-radius: 50%;
      transform-style: preserve-3d;
    }

    .marquee-track {
      display: flex;
      gap: 48px;
      white-space: nowrap;
      animation: marqueeScroll 26s linear infinite;
      will-change: transform;
    }
    @keyframes marqueeScroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .marquee-mask {
      overflow: hidden;
      mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
    }

    @media (prefers-reduced-motion: reduce) {
      .fade-up { transition: none; opacity: 1; transform: none; }
      .scroll-indicator, .marquee-track, .photo-dot { animation: none; }
      .name-line:hover .name-char { animation: none; }
    }
  `}</style>
);

/* ---------------- helpers ---------------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`fade-up ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* 3D kinetic text — each character gets its own staggered pop-up transform */
function KineticLine({ text, style, charDelayStep = 22 }) {
  return (
    <span className="name-line" style={style}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="name-char"
          style={{ animationDelay: `${i * charDelayStep}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

/* ---------------- data ---------------- */

const EXPERIENCE = [
  {
    period: "Jun 2025 — Dec 2025",
    role: "UI Designer",
    org: "SnS Inc",
    place: "Guwahati",
    points: [
      "Designed modern, user-friendly interfaces that improved usability and visual consistency across web applications.",
      "Built wireframes, mockups, and interactive prototypes in Figma to align design decisions with business goals.",
    ],
  },
  {
    period: "Feb 2025 — Apr 2025",
    role: "Graphics Designer",
    org: "Zola Adventures Rides",
    place: "Guwahati",
    points: [
      "Designed company logos, color systems, and typography for a consistent brand identity.",
      "Created brand guidelines used across marketing and product touchpoints.",
    ],
  },
  {
    period: "Jul 2024 — Jan 2025",
    role: "Software Development Engineer I",
    org: "Synthweb",
    place: "Guwahati",
    points: [
      "Built web applications with React.js, Node.js, MongoDB, HTML, CSS and JavaScript.",
      "Automated internal processes, improving efficiency and user experience.",
      "Worked across the full development lifecycle — design, development, testing.",
    ],
  },
  {
    period: "Jun 2024 — Aug 2024",
    role: "Frontend Developer (Vocational Trainee)",
    org: "SoluLab",
    place: "Ahmedabad · Remote",
    points: [
      "Worked as a React.js vocational trainee on production front-end features for client products.",
    ],
  },
  {
    period: "Jul 2023 — Sep 2023",
    role: "Software Development Intern",
    org: "Nativebyte Software LLP",
    place: "New Delhi",
    points: [
      "Designed and developed responsive user interfaces using HTML, CSS and JavaScript.",
      "Improved usability and layout performance across devices.",
    ],
  },
  {
    period: "Jul 2022 — Aug 2022",
    role: "Software Application Developer",
    org: "Assam Power Distribution Company Ltd.",
    place: "Guwahati",
    points: [
      "Built a Meter Registry System interface with Flutter to improve usability for field applications.",
      "Designed and implemented RESTful APIs for data integration between systems.",
    ],
  },
];

const SKILLS = {
  "UI / UX Design": ["Figma", "Adobe XD", "Adobe Illustrator", "Adobe Photoshop", "Adobe Premiere Pro", "Sketch"],
  "Frontend": ["React.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Flutter"],
  "Backend & Data": ["Node.js", "MongoDB", "Mongoose", "Python", "SQL", "RESTful APIs"],
  "Tools": ["GitHub", "VS Code", "Postman", "Google Colab", "Roboflow"],
};

const MARQUEE_SKILLS = [
  "React.js", "TypeScript", "Figma", "Node.js", "MongoDB", "Python",
  "Adobe XD", "OpenCV", "Flutter", "JavaScript", "Postman", "SQL",
];

const MUDRA_STAGES = [
  { label: "Capture", detail: "Sourced image & video references of Sattriya double-handed mudras." },
  { label: "Annotate", detail: "Labelled and augmented frames for supervised training in Roboflow." },
  { label: "Train", detail: "Trained YOLOv5 / YOLOv8 object-detection models in Google Colab." },
  { label: "Recognize", detail: "Ran real-time inference on live video using OpenCV." },
];

const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* ---------------- decorative SVG motifs ---------------- */

function WeaveMark({ size = 54, color = palette.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="2" y="2" width="60" height="60" rx="4" stroke={color} strokeWidth="1.2" opacity="0.5" />
      <path d="M14 50L50 14" stroke={color} strokeWidth="1.4" />
      <path d="M14 38L38 14" stroke={color} strokeWidth="1.4" />
      <path d="M26 50L50 26" stroke={color} strokeWidth="1.4" />
      <circle cx="32" cy="32" r="4.5" fill={color} />
    </svg>
  );
}

function FloatingRing({ top, left, size, dur = 14, delay = 0 }) {
  return (
    <div
      className="ornament-ring"
      style={{
        top, left, width: size, height: size,
        animation: `floatRing ${dur}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

const floatKeyframes = (
  <style>{`
    @keyframes floatRing {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-18px) rotate(8deg); }
    }
    @keyframes drawLine {
      from { stroke-dashoffset: 240; }
      to { stroke-dashoffset: 0; }
    }
  `}</style>
);

/* ---------------- mudra signature diagram (with line-draw motion) ---------------- */

function MudraDiagram() {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStage((s) => (s + 1) % MUDRA_STAGES.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        border: `1px solid ${palette.line}`,
        background: palette.indigoDeep,
        borderRadius: 8,
        padding: "34px 30px",
        color: palette.paper,
        position: "relative",
        overflow: "hidden",
        transformStyle: "preserve-3d",
      }}
    >
      <div className="blob-grain" />
      <svg
        width="100%" height="160" viewBox="0 0 320 160"
        style={{ position: "absolute", top: 0, right: 0, opacity: 0.35 }}
      >
        <path
          d="M10 140 C 80 20, 160 160, 310 30"
          stroke={palette.goldSoft} strokeWidth="1.2" fill="none"
          strokeDasharray="6 6"
          style={{ strokeDasharray: 240, animation: "drawLine 3.5s ease-out forwards" }}
        />
      </svg>
      <div className="cd-mono" style={{ fontSize: 12, letterSpacing: "0.1em", color: palette.goldSoft, marginBottom: 22, position: "relative" }}>
        PIPELINE
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
        {MUDRA_STAGES.map((s, i) => (
          <div key={s.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className={`mudra-stage ${i <= stage ? "active" : ""}`} />
              {i < MUDRA_STAGES.length - 1 && (
                <div
                  style={{
                    width: 1, flex: 1, minHeight: 38,
                    background: i < stage ? palette.gold : "rgba(246,241,231,0.18)",
                    transition: "background 0.4s ease",
                  }}
                />
              )}
            </div>
            <div style={{ paddingBottom: 22 }}>
              <div
                className="cd-serif"
                style={{
                  fontSize: 19, fontWeight: 600,
                  color: i <= stage ? palette.paper : "rgba(246,241,231,0.45)",
                  transition: "color 0.4s ease, transform 0.4s ease",
                  transform: i === stage ? "translateX(4px)" : "translateX(0)",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  color: i <= stage ? "rgba(246,241,231,0.75)" : "rgba(246,241,231,0.3)",
                  marginTop: 4, maxWidth: 320, lineHeight: 1.5,
                  transition: "color 0.4s ease",
                }}
              >
                {s.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- header ---------------- */

function Header({ onNav }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div
      style={{
        position: "sticky", top: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 8vw",
        background: scrolled ? "rgba(246,241,231,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? `1px solid ${palette.line}` : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div className="cd-serif" style={{ fontWeight: 700, fontSize: 19, letterSpacing: "-0.01em" }}>
        C. Das
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        {navItems.map((n) => (
          <span key={n.id} className="nav-link" onClick={() => onNav(n.id)}>
            {n.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- hero (with 3D tilt photo + kinetic type) ---------------- */

function Hero({ onNav }) {
  const photoRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = photoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 16 });
  };
  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="cd-section"
      style={{
        minHeight: "94vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: 40,
        paddingBottom: 40,
        position: "relative",
      }}
    >
      <FloatingRing top="14%" left="4%" size={70} dur={16} />
      <FloatingRing top="68%" left="2%" size={40} dur={11} delay={1.2} />

      <div className="eyebrow">Software Engineer · UI/UX &amp; Frontend</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.25fr 0.9fr",
          gap: "4vw",
          alignItems: "center",
        }}
        className="hero-top-grid"
      >
        <div className="name-3d-wrap">
          <h1 className="cd-serif" style={{ fontSize: "clamp(46px, 8.4vw, 102px)", lineHeight: 0.98, fontWeight: 600, margin: 0, letterSpacing: "-0.01em" }}>
            <KineticLine text="Chiranjib" style={{}} />
            <KineticLine text="Das" style={{}} charDelayStep={30} />
          </h1>
        </div>

        <div
          className="photo-stage"
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div
            ref={photoRef}
            className="photo-card"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              width: "min(280px, 70vw)",
            }}
          >
            <div className="photo-glow" />
            <div className="photo-frame" style={{ aspectRatio: "3 / 4", border: `1px solid ${palette.line}`, background: palette.paperDeep }}>
              <img src={PROFILE_IMG} alt="Chiranjib Das" />
            </div>
            <div className="photo-tag" style={{ bottom: -14, left: -14 }}>
              <span className="photo-dot" /> Guwahati, IN
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: "6vw",
          marginTop: 40,
          alignItems: "end",
        }}
        className="hero-grid"
      >
        <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: palette.inkSoft, maxWidth: 560, lineHeight: 1.55, margin: 0 }}>
          I design interfaces and build the frontends that hold them up — React, TypeScript, and a habit of
          shipping clean, user-centred products. Lately, also teaching a computer to recognise classical
          Assamese dance.
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-start" }}>
          <button className="btn-primary" onClick={() => onNav("work")}>
            See the work <ArrowRight size={16} />
          </button>
          <button className="btn-ghost" onClick={() => onNav("contact")}>
            Get in touch
          </button>
        </div>
      </div>

      <div style={{ marginTop: 56, display: "flex", alignItems: "center", gap: 18, fontSize: 13.5, color: palette.inkSoft }}>
        <MapPin size={14} />
        <span>Guwahati, Assam, India</span>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: palette.line }} />
        <span className="cd-mono">EN · HI · AS · BN</span>
      </div>

      <div style={{ position: "absolute", bottom: 16, left: "8vw" }}>
        <div className="scroll-indicator" />
      </div>

      <style>{`
        @media (max-width: 880px) {
          .hero-top-grid { grid-template-columns: 1fr !important; }
          .hero-top-grid > div:last-child { margin-top: 30px; order: -1; }
        }
        @media (max-width: 800px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- about ---------------- */

function About() {
  return (
    <div className="cd-section" id="about">
      <Reveal>
        <div className="eyebrow">About</div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "6vw" }} className="about-grid">
        <Reveal>
          <p className="cd-serif" style={{ fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.3, fontWeight: 500, margin: 0 }}>
            A frontend engineer with a designer's eye — and a designer who can ship the code behind their own
            mockups.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ fontSize: 15.5, color: palette.inkSoft, lineHeight: 1.75 }}>
            <p style={{ marginTop: 0 }}>
              I'm a Software Engineer based in Guwahati, with a B.Tech in Information Technology from Gauhati
              University. Over the past two years I've moved between UI/UX design and full-stack development —
              sometimes on the same project — building interfaces in Figma one week and the React components
              behind them the next.
            </p>
            <p>
              My focus is React.js and TypeScript on the frontend, Node.js and MongoDB on the backend, and a
              steady habit of treating clean code and design systems as the same discipline. Outside client
              work, I built a computer-vision project recognising Sattriya dance mudras — part technical
              exercise, part attempt to digitise a piece of Assamese cultural heritage.
            </p>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 800px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- skills (with marquee ticker) ---------------- */

function Skills() {
  return (
    <div className="cd-section" id="skills" style={{ background: palette.paperDeep, overflow: "hidden" }}>
      <Reveal>
        <div className="eyebrow">Skills</div>
      </Reveal>

      <div className="marquee-mask" style={{ margin: "0 -8vw 50px", padding: "18px 0", borderTop: `1px solid ${palette.line}`, borderBottom: `1px solid ${palette.line}` }}>
        <div className="marquee-track">
          {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((s, i) => (
            <span key={i} className="cd-serif" style={{ fontSize: 26, fontWeight: 500, color: i % 2 === 0 ? palette.ink : palette.gold, display: "flex", alignItems: "center", gap: 20 }}>
              {s} <span style={{ fontSize: 14, color: palette.line }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "40px 60px" }} className="skills-grid">
        {Object.entries(SKILLS).map(([group, items], i) => (
          <Reveal key={group} delay={i * 80}>
            <div>
              <div className="cd-serif" style={{ fontSize: 19, fontWeight: 600, marginBottom: 16 }}>
                {group}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                {items.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 760px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- experience ---------------- */

function Experience() {
  return (
    <div className="cd-section" id="experience">
      <Reveal>
        <div className="eyebrow">Experience</div>
      </Reveal>
      <Reveal>
        <h2 className="cd-serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 12px", fontWeight: 600 }}>
          Six roles, one thread
        </h2>
      </Reveal>
      <div>
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 60}>
            <div className="exp-row">
              <div className="cd-mono" style={{ fontSize: 12.5, color: palette.inkSoft, paddingTop: 4 }}>
                {e.period}
              </div>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
                  <span className="cd-serif" style={{ fontSize: 21, fontWeight: 600 }}>{e.role}</span>
                  <span style={{ color: palette.gold, fontWeight: 600, fontSize: 15 }}>{e.org}</span>
                  <span style={{ color: palette.inkSoft, fontSize: 13 }}>· {e.place}</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: palette.inkSoft, fontSize: 14.5, lineHeight: 1.7 }}>
                  {e.points.map((p, pi) => (<li key={pi}>{p}</li>))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: `1px solid ${palette.line}` }} />
      </div>
    </div>
  );
}

/* ---------------- work / projects ---------------- */

function Work() {
  return (
    <div className="cd-section" id="work">
      <Reveal>
        <div className="eyebrow">Selected Work</div>
      </Reveal>
      <Reveal>
        <h2 className="cd-serif" style={{ fontSize: "clamp(28px, 4.2vw, 46px)", margin: "0 0 48px", fontWeight: 600, maxWidth: 700 }}>
          A heritage dance, read by a machine.
        </h2>
      </Reveal>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }} className="signature-grid">
        <Reveal>
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
              {["Computer Vision", "YOLOv5/v8", "OpenCV", "Roboflow"].map((t) => (
                <span key={t} className="skill-tag cd-mono" style={{ fontSize: 11.5, borderColor: palette.gold }}>{t}</span>
              ))}
            </div>
            <h3 className="cd-serif" style={{ fontSize: 30, fontWeight: 600, margin: "0 0 14px" }}>
              Recognition of Sattriya Dance<br />Double-Handed Mudras
            </h3>
            <p style={{ color: palette.inkSoft, fontSize: 15.5, lineHeight: 1.7, maxWidth: 480 }}>
              Sattriya is a classical Assamese dance form built on precise hand gestures, or mudras. This
              project trains an object-detection model to identify double-handed mudras from images and live
              video — annotating and augmenting a custom dataset, then running real-time inference to make a
              piece of intangible cultural heritage machine-readable.
            </p>
            <div style={{ marginTop: 18, fontSize: 13, color: palette.inkSoft }} className="cd-mono">
              Aug 2023 — Jun 2024
            </div>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <MudraDiagram />
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 860px) { .signature-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <div style={{ marginTop: 70, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }} className="proj-grid">
        <Reveal>
          <div className="proj-card" style={{ padding: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div className="cd-mono" style={{ fontSize: 11.5, color: palette.indigo, marginBottom: 14 }}>BRAND IDENTITY</div>
              <WeaveMark size={30} color={palette.rust} />
            </div>
            <h4 className="cd-serif" style={{ fontSize: 21, fontWeight: 600, margin: "0 0 10px" }}>Zola Adventures Rides</h4>
            <p style={{ color: palette.inkSoft, fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>
              Logo, color system and typography for an adventure-rides brand, packaged into a guideline
              document to keep the visual identity consistent across touchpoints.
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="proj-card" style={{ padding: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div className="cd-mono" style={{ fontSize: 11.5, color: palette.indigo, marginBottom: 14 }}>UTILITY INTERFACE</div>
              <WeaveMark size={30} color={palette.indigo} />
            </div>
            <h4 className="cd-serif" style={{ fontSize: 21, fontWeight: 600, margin: "0 0 10px" }}>Meter Registry System</h4>
            <p style={{ color: palette.inkSoft, fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>
              Flutter interface built at Assam Power Distribution Co. to make meter registration usable in
              the field, backed by RESTful APIs for cross-system data integration.
            </p>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) { .proj-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

/* ---------------- contact / footer ---------------- */

function Contact() {
  return (
    <div className="cd-section" id="contact" style={{ background: palette.indigoDeep, color: palette.paper, overflow: "hidden", position: "relative" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.06 }} preserveAspectRatio="none">
        <pattern id="weavePattern" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40L40 0" stroke={palette.paper} strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#weavePattern)" />
      </svg>

      <Reveal>
        <div className="eyebrow" style={{ color: palette.goldSoft }}>
          <span style={{ color: palette.goldSoft }}>Contact</span>
        </div>
      </Reveal>
      <Reveal>
        <h2 className="cd-serif" style={{ fontSize: "clamp(34px, 6vw, 64px)", fontWeight: 600, margin: "0 0 28px", lineHeight: 1.08, maxWidth: 760 }}>
          Building something good?<br />Let's talk.
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <a href="mailto:chiranjibdas28094@gmail.com" className="cd-serif cd-link-underline" style={{ fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 14 }}>
          chiranjibdas28094@gmail.com <ArrowUpRight size={26} />
        </a>
      </Reveal>

      <div style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 36 }}>
        <Reveal delay={160}>
          <a href="tel:+919864887312" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "rgba(246,241,231,0.8)" }} className="cd-link-underline">
            <Phone size={15} /> +91 98648 87312
          </a>
        </Reveal>
        <Reveal delay={200}>
          <a href="https://www.linkedin.com/in/chiranjib-das-760194242/" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "rgba(246,241,231,0.8)" }} className="cd-link-underline">
            <Linkedin size={15} /> LinkedIn
          </a>
        </Reveal>
        <Reveal delay={240}>
          <a href="https://www.instagram.com/chiranjib.dx?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "rgba(246,241,231,0.8)" }} className="cd-link-underline">
            <Instagram size={15} /> @chiranjib__dx.music
          </a>
        </Reveal>
        <Reveal delay={280}>
          <a href="https://chiranjib-das-wgvbtfo.gamma.site/" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "rgba(246,241,231,0.8)" }} className="cd-link-underline">
            <ArrowUpRight size={15} /> Portfolio site
          </a>
        </Reveal>
      </div>

      <div style={{ marginTop: 80, paddingTop: 24, borderTop: "1px solid rgba(246,241,231,0.15)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12.5, color: "rgba(246,241,231,0.55)" }} className="cd-mono">
        <span>© 2026 Chiranjib Das</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MapPin size={12} /> Guwahati, Assam, India
        </span>
      </div>
    </div>
  );
}

/* ---------------- root ---------------- */

export default function Portfolio() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="cd-root">
      {fontLinks}
      {floatKeyframes}
      <Header onNav={scrollTo} />
      <Hero onNav={scrollTo} />
      <div className="weave-rule" />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Contact />
    </div>
  );
}
