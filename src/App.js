import { useState, useEffect, useRef } from "react";
import photo from "./assets/ASHOK.jpeg";
/* ─── Google Fonts + Global Styles ─────────────────────────────────────────── */
const Fonts = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body, * { font-family: 'Syne', system-ui, sans-serif; }
    .mono { font-family: 'DM Mono', monospace; }
    .serif { font-family: 'Lora', serif; }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(36px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInLeft {
      from { opacity: 0; transform: translateX(-30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeInRight {
      from { opacity: 0; transform: translateX(30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes pulseGlow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.5); }
      50%       { box-shadow: 0 0 0 8px rgba(99,102,241,0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(-2deg); }
      50%       { transform: translateY(-10px) rotate(2deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes rotateSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.85); }
      to   { opacity: 1; transform: scale(1); }
    }
    .hero-enter { animation: fadeInUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .hero-enter-1 { animation-delay: 0.05s; }
    .hero-enter-2 { animation-delay: 0.15s; }
    .hero-enter-3 { animation-delay: 0.28s; }
    .hero-enter-4 { animation-delay: 0.42s; }
    .hero-photo-enter { animation: scaleIn 1s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both; }
    .scroll-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .scroll-reveal.in-view { opacity: 1; transform: translateY(0); }
    .stagger-child { opacity: 0; transform: translateY(22px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .stagger-child.in-view { opacity: 1; transform: translateY(0); }
    .stagger-child:nth-child(1) { transition-delay: 0.05s; }
    .stagger-child:nth-child(2) { transition-delay: 0.12s; }
    .stagger-child:nth-child(3) { transition-delay: 0.19s; }
    .stagger-child:nth-child(4) { transition-delay: 0.26s; }
    .stagger-child:nth-child(5) { transition-delay: 0.33s; }
    .stagger-child:nth-child(6) { transition-delay: 0.40s; }
    .stagger-child:nth-child(7) { transition-delay: 0.47s; }
    .stagger-child:nth-child(8) { transition-delay: 0.54s; }
    .role-enter { animation: fadeInUp 0.38s cubic-bezier(0.22,1,0.36,1) both; }
    .noise-bg::after {
      content: '';
      position: fixed;
      inset: 0;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
      opacity: 0.4;
      z-index: 9999;
    }
    .shimmer-text {
      background: linear-gradient(90deg, #6366f1, #a78bfa, #ec4899, #6366f1);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }
    .nav-link { display: none; }
    @media(min-width:768px){ .nav-link { display: block !important; } }
  `}</style>
);

function useReveal(stagger = false) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cls = stagger ? "stagger-child" : "scroll-reveal";
    const targets = stagger ? Array.from(el.querySelectorAll(`.${cls}`)) : [el];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in-view"); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, [stagger]);
  return ref;
}

/* ─── Data ──────────────────────────────────────────────────────────────────── */
const LINKS = {
  github:   "https://github.com/AshokKumar2525",
  linkedin: "https://www.linkedin.com/in/ashok025",
  email:    "ashokkumarmalineni25@gmail.com",
  leetcode: "https://leetcode.com/u/Ashok_Kumar_25/",
  kaggle:   "https://kaggle.com/ashokkumarmalineni",
};

const ROLES = ["AI Engineer","ML Engineer","Python Developer","Data Engineer","Data Scientist","Problem Solver"];

const SKILLS = [
  { cat: "Programming",  items: ["Python", "JavaScript", "Java", "SQL"],                                         icon: "⌨️" },
  { cat: "ML & AI",      items: ["Scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "NLP", "Transformers"],      icon: "🤖" },
  { cat: "LLM & RAG",    items: ["LangChain", "LangGraph", "LLaMA", "Hugging Face", "OpenAI API", "FAISS"],      icon: "🧠" },
  { cat: "Backend",      items: ["FastAPI", "Flask", "REST API", "WebSockets", "Firebase Functions"],             icon: "⚙️" },
  { cat: "Data & Cloud", items: ["NumPy", "Pandas", "Matplotlib", "Docker", "Airflow", "AWS"],                   icon: "☁️" },
  { cat: "Databases",    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "Supabase"],                      icon: "🗄️" },
  { cat: "Math for ML",  items: ["Linear Algebra", "Probability", "Statistics", "Optimization"],                 icon: "📐" },
  { cat: "Tools",        items: ["Git", "Docker", "Postman", "Jupyter", "VS Code"],                              icon: "🛠️" },
];

const PROJECTS = [
  {
    title: "AutoStream — Conversational AI Lead Agent",
    stack: ["Python","LangGraph","Gemini Flash","FAISS","FastAPI","RAG","WhatsApp API"],
    desc: "Stateful LangGraph agent deployed on WhatsApp for automated lead generation. Classifies user intent across multi-turn sessions (greeting → inquiry → high_intent), grounds Gemini responses with a custom FAISS + HuggingFace RAG pipeline to prevent hallucinations, and captures structured CRM data automatically.",
    link: "https://github.com/AshokKumar2525/autostream-lead-agent",
    color: "#6366f1",
  },
  {
    title: "Intelligent ETL Pipeline",
    stack: ["Python","FastAPI","Airflow","PostgreSQL","Docker","Scikit-learn","React"],
    desc: "Production ETL system ingesting REST APIs, PDFs, CSVs, and streams with watermark-based fetching, automated schema detection, ML anomaly detection with SHAP explanations, and data drift monitoring — containerized via Docker Compose and streamed live to a React dashboard over WebSockets.",
    link: "https://github.com/AshokKumar2525/Intelligent-ETL-Pipeline",
    color: "#8b5cf6",
  },
  {
    title: "GRID 6.0 Smart Vision",
    stack: ["Python","OpenCV","OCR","Flask"],
    desc: "Real-time CV pipeline for retail shelf automation. Detects product brands (~85% accuracy across 20+ brands), reads expiry dates via OCR, performs item counting, and assesses product freshness — all served through a low-latency Flask REST backend for live video inference.",
    link: "https://github.com/AshokKumar2525/GRID_6.0_SMART_VISION",
    color: "#ec4899",
  },
  {
    title: "Offroad Semantic Segmentation",
    stack: ["Python","PyTorch","DeepLabV3+","ResNet50","Albumentations","OpenCV"],
    desc: "Pixel-wise segmentation of desert offroad scenes using DeepLabV3+ with an ImageNet-pretrained ResNet50 backbone, trained on the Duality Falcon dataset. Classifies 10 terrain classes at 512×512 using Lovász-Softmax + Focal loss with class-balanced sampling.",
    link: "https://github.com/Masthan-Basha/duality-hackathon",
    color: "#f59e0b",
  },
  {
    title: "HireLens — Fake Job Detection",
    stack: ["Python","NLP","Random Forest","Flask"],
    desc: "Fake job posting detector combining NLP feature engineering with Random Forest classification, achieving 99% accuracy. Addresses class imbalance via SMOTE oversampling and packages the full preprocessing-to-prediction pipeline as a deployable Flask web service.",
    link: "https://github.com/AshokKumar2525/Hirelens",
    color: "#10b981",
  },
];

const CERTIFICATIONS = [
  { name: "IBM Data Science Professional Certificate",   issuer: "Coursera",                           link: "https://drive.google.com/file/d/1u76E_PEv_zQXs3swA7NLbCyoTAc2KrHB/view?usp=sharing" },
  { name: "Machine Learning Specialization",             issuer: "Coursera · Stanford / DeepLearning.AI", link: "https://drive.google.com/file/d/18QqQpSd6SUPYP49IZ2Ww0kl7i0rl2fkI/view?usp=sharing" },
  { name: "AI Fundamentals",                             issuer: "IBM SkillBuild",                      link: "https://drive.google.com/file/d/10ANvgD2nzT3BNJq9kd9hqUzYTXS7cV5w/view?usp=sharing" },
  { name: "Generative Models for Developers",            issuer: "Infosys Springboard",                 link: "https://drive.google.com/file/d/14XaWkYbJqwA1rO6JgIjP--RW04tM4xB4/view?usp=sharing" },
  { name: "AI Primer Certification",                     issuer: "Infosys Springboard",                 link: "https://drive.google.com/file/d/196OIsYRSfzb5KE8xd_LTEb57rY0ldZ3E/view?usp=sharing" },
];

const ACHIEVEMENTS = [
  { label: "GATE 2026",    highlight: "AIR 4412",           desc: "Top 5% among ~80,000 aspirants · Data Science & AI", link: "https://drive.google.com/file/d/15tqGIzfvH_1O9GICHDIWiAuxrHO-yviK/view?usp=sharing", icon: "🏆", color: "#f59e0b" },
  { label: "SIH 2025",     highlight: "Internal Winner",    desc: "Outperformed 100+ teams · Smart India Hackathon 2025", link: null, icon: "🥇", color: "#6366f1" },
  { label: "Flipkart GRiD 6.0", highlight: "Semi-Finalist", desc: "Top 10% nationally · Robotics Challenge 2024", link: null, icon: "🤖", color: "#ec4899" },
  { label: "LeetCode",     highlight: "800+ Problems",      desc: "Top 15% globally · 30%+ improvement in coding speed", link: "https://leetcode.com/u/Ashok_Kumar_25/", icon: "💻", color: "#10b981" },
];

/* ─── Icons ──────────────────────────────────────────────────────────────────── */
const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);
const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const EmailIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
  </svg>
);
const LinkIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const KaggleIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.334z"/>
  </svg>
);
const LeetcodeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 01.066-.523 2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0013.483 0z"/>
  </svg>
);
const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3a6 6 0 009 9 9 9 0 11-9-9z"/>
  </svg>
);

/* ─── Theme ──────────────────────────────────────────────────────────────────── */
function useTheme(dark) {
  return {
    bg:        dark ? "#06060a" : "#fafaf9",
    bgAlt:     dark ? "#0e0e14" : "#f0f0ef",
    surface:   dark ? "#13131a" : "#ffffff",
    surfaceHov:dark ? "#1a1a24" : "#f7f7f7",
    border:    dark ? "#1e1e2e" : "#e2e2df",
    borderHov: dark ? "#3d3d5c" : "#c8c8c5",
    text:      dark ? "#f0f0f5" : "#111118",
    textSub:   dark ? "#8888aa" : "#666678",
    textMid:   dark ? "#c0c0d8" : "#333344",
    accent:    "#6366f1",
    accent2:   "#a78bfa",
    accent3:   "#ec4899",
    glow:      dark ? "rgba(99,102,241,0.15)" : "rgba(99,102,241,0.08)",
  };
}

/* ─── Section ────────────────────────────────────────────────────────────────── */
const Section = ({ id, children, style, className = "" }) => {
  const ref = useReveal(false);
  return (
    <section id={id} style={style} className={className}>
      <div ref={ref} className="scroll-reveal" style={{ maxWidth: 1060, margin: "0 auto", padding: "96px 24px" }}>
        {children}
      </div>
    </section>
  );
};

const SectionTitle = ({ children, t, sub }) => (
  <div style={{ marginBottom: 56 }}>
    <p className="mono" style={{ fontSize: 11, letterSpacing: "0.15em", color: t.accent, marginBottom: 10, textTransform: "uppercase" }}>
      ── {sub || children}
    </p>
    <h2 style={{ fontSize: "clamp(28px,5vw,42px)", fontWeight: 800, letterSpacing: "-1px", color: t.text, lineHeight: 1.1 }}>
      {children}
    </h2>
    <div style={{ marginTop: 14, display: "flex", gap: 6, alignItems: "center" }}>
      <div style={{ width: 40, height: 3, background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`, borderRadius: 99 }} />
      <div style={{ width: 8, height: 3, background: t.accent3, borderRadius: 99 }} />
    </div>
  </div>
);

/* ─── Main ────────────────────────────────────────────────────────────────────── */
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleKey, setRoleKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const t = useTheme(dark);

  useEffect(() => {
    const timer = setInterval(() => { setRoleIdx((i) => (i + 1) % ROLES.length); setRoleKey((k) => k + 1); }, 2600);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["About", "Skills", "Projects", "Experience", "Certifications", "Achievements", "Contact"];

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 0.4s, color 0.4s" }}>
      <Fonts />

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, height: 58,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(16px, 5vw, 64px)",
        background: dark ? "rgba(6,6,10,0.85)" : "rgba(250,250,249,0.85)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? t.border : "transparent"}`,
        transition: "border-color 0.3s, background 0.3s",
      }}>
        <a href="#top" style={{ fontWeight: 800, fontSize: 16, background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textDecoration: "none", letterSpacing: "1px" }}>
          AKM
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {navLinks.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="nav-link" style={{
              fontSize: 12, fontWeight: 600, color: t.textSub, textDecoration: "none",
              transition: "color 0.2s", letterSpacing: "0.03em",
            }}
            onMouseEnter={(e) => (e.target.style.color = t.accent)}
            onMouseLeave={(e) => (e.target.style.color = t.textSub)}
            >{n}</a>
          ))}
          <button onClick={() => setDark(!dark)} style={{
            width: 34, height: 34, borderRadius: "50%", border: `1px solid ${t.border}`,
            background: t.surface, color: t.textSub, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.color = t.accent; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textSub; }}
          aria-label="Toggle theme">
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="top" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "80px 24px 0", position: "relative", overflow: "hidden",
      }}>
        {/* Mesh gradient background */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: dark
            ? "radial-gradient(ellipse 80% 60% at 50% 10%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(236,72,153,0.07) 0%, transparent 60%)"
            : "radial-gradient(ellipse 80% 60% at 50% 10%, rgba(99,102,241,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(236,72,153,0.05) 0%, transparent 60%)",
        }} />
        {/* Dot grid */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: `radial-gradient(${dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }} />

        {/* Floating decorative ring */}
        <div style={{
          position: "absolute", top: "15%", right: "10%",
          width: 160, height: 160, borderRadius: "50%",
          border: `1px solid ${dark ? "rgba(99,102,241,0.12)" : "rgba(99,102,241,0.08)"}`,
          animation: "rotateSlow 20s linear infinite", pointerEvents: "none",
        }}>
          <div style={{
            position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)",
            width: 8, height: 8, borderRadius: "50%", background: t.accent,
          }} />
        </div>

        <div style={{ position: "relative", maxWidth: 900, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          
          {/* Photo */}
          <div className="hero-photo-enter" style={{
            marginBottom: 32,
            position: "relative", display: "inline-block",
          }}>
            <div style={{
              width: 120, height: 120, borderRadius: "50%",
              background: `linear-gradient(135deg, ${t.accent}, ${t.accent2}, ${t.accent3})`,
              padding: 3, animation: "float 5s ease-in-out infinite",
            }}>
              <div style={{
                width: "100%", height: "100%", borderRadius: "50%",
                background: t.surface,
                display: "flex", alignItems: "center", justifyContent: "center",
                overflow: "hidden", fontSize: 42, fontWeight: 800,
                color: t.accent, letterSpacing: "-1px",
              }}>
                <img src={photo} alt="Ashok Kumar" style={{width:"100%",height:"100%",objectFit:"cover"}} />
              </div>
            </div>
            <div style={{
              position: "absolute", bottom: 4, right: 4,
              width: 22, height: 22, borderRadius: "50%",
              background: "#22c55e", border: `3px solid ${t.bg}`,
              animation: "pulseGlow 2.5s infinite",
            }} />
          </div>

          {/* Status badge */}
          <div className="hero-enter hero-enter-1" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 11, fontWeight: 600, padding: "6px 16px", borderRadius: 999,
            background: t.surface, border: `1px solid ${t.border}`,
            color: t.textSub, marginBottom: 22, letterSpacing: "0.06em",
          }}>
            <span className="mono">✦ Open to opportunities</span>
          </div>

          {/* Name */}
          <h1 className="hero-enter hero-enter-2" style={{
            fontSize: "clamp(44px, 9vw, 82px)", fontWeight: 800,
            letterSpacing: "-3px", lineHeight: 1, marginBottom: 12,
            color: t.text, textAlign: "center",
          }}>
            Ashok Kumar{" "}
            <span style={{ background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Malineni
            </span>
          </h1>

          {/* Animated role */}
          <div className="hero-enter hero-enter-3" style={{ height: 30, marginBottom: 20, overflow: "hidden" }}>
            <p key={roleKey} className="role-enter mono" style={{ fontSize: 15, fontWeight: 500, color: t.accent2, letterSpacing: "0.05em" }}>
              ↳ {ROLES[roleIdx]}
            </p>
          </div>

          {/* Tagline */}
          <p className="hero-enter hero-enter-4 serif" style={{
            fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.8, color: t.textSub,
            maxWidth: 520, textAlign: "center", margin: "0 auto 40px", fontStyle: "italic",
          }}>
            CS student building production AI systems — RAG pipelines, CV models, and intelligent agents. Turning raw data into real-world impact.
          </p>

          {/* Social links */}
          <div className="hero-enter hero-enter-4" style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {[
              { icon: <GithubIcon />, href: LINKS.github, label: "GitHub" },
              { icon: <LinkedinIcon />, href: LINKS.linkedin, label: "LinkedIn" },
              { icon: <EmailIcon />, href: `mailto:${LINKS.email}`, label: "Email" },
              { icon: <KaggleIcon />, href: LINKS.kaggle, label: "Kaggle" },
              { icon: <LeetcodeIcon />, href: LINKS.leetcode, label: "LeetCode" },
            ].map(({ icon, href, label }) => (
              <SocialLink key={label} href={href} icon={icon} label={label} t={t} />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 36, display: "flex", flexDirection: "column",
          alignItems: "center", gap: 6, color: t.textSub, opacity: 0.4,
        }}>
          <span className="mono" style={{ fontSize: 10, letterSpacing: "0.15em" }}>scroll</span>
          <div style={{ width: 1, height: 36, background: "currentColor" }} />
        </div>
      </section>

      {/* ── About ── */}
      <Section id="about" style={{ background: t.bgAlt }}>
        <SectionTitle t={t} sub="Who I Am">About</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 60 }}>
          <div>
            <p className="serif" style={{ fontSize: 16, lineHeight: 2, color: t.textSub, marginBottom: 18, fontStyle: "italic" }}>
              I'm a Computer Science student at RGUKT RK Valley, specializing in Machine Learning and AI. I build end-to-end systems — ETL pipelines, conversational AI agents, and computer vision applications — with a strong focus on production-quality code.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: t.textSub }}>
              Beyond frameworks, I care about fundamentals: algorithms, mathematics, and systems thinking. I've solved 800+ DSA problems on LeetCode and qualified GATE 2026 in the top 5% — both reflect how I approach every problem.
            </p>
          </div>
          <div>
            {[
              { label: "Machine Learning & AI",   val: "RAG · LangChain · CV · NLP", icon: "🤖" },
              { label: "Problem Solving (DSA)",   val: "800+ LeetCode · Top 15% Global", icon: "🧩" },
              { label: "Math Foundation",         val: "Linear Algebra · Probability · Stats", icon: "📐" },
              { label: "Education",               val: "B.Tech CSE · CGPA 9.10 · 2027", icon: "🎓" },
              { label: "Location",                val: "Kadapa, Andhra Pradesh, India", icon: "📍" },
            ].map(({ label, val, icon }) => (
              <div key={label} style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: "16px 0", borderBottom: `1px solid ${t.border}`,
              }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <div style={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: t.textMid }}>{label}</span>
                  <span className="mono" style={{ fontSize: 11, color: t.textSub, textAlign: "right" }}>{val}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Skills ── */}
      <Section id="skills">
        <SectionTitle t={t} sub="What I Work With">Skills</SectionTitle>
        <SkillsGrid t={t} />
      </Section>

      {/* ── Projects ── */}
      <Section id="projects" style={{ background: t.bgAlt }}>
        <SectionTitle t={t} sub="Things I've Built">Projects</SectionTitle>
        <ProjectsGrid t={t} />
      </Section>

      {/* ── Experience ── */}
      <Section id="experience">
        <SectionTitle t={t} sub="Where I've Contributed">Experience</SectionTitle>
        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div style={{
            position: "absolute", left: 20, top: 0, bottom: 0, width: 2,
            background: `linear-gradient(to bottom, ${t.accent}, ${t.accent2}, transparent)`,
          }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 32, paddingLeft: 56 }}>
            <ExperienceCard
              title="Open Source Contributor"
              org="GirlScript Summer of Code"
              period="Jul 2025 – Sep 2025"
              status="completed"
              bullets={[
                "Built a real-time face accessory detection system using OpenCV and deep learning with cooldown-based gTTS voice prompts, night-mode enhancement, and tamper detection.",
                "Designed NLP-based PDF extraction pipelines cutting manual preprocessing by ~60%; built a collaborative filtering recommendation model from scratch.",
                "Contributed 13 merged pull requests across OpenCV, NLP, and ML repositories.",
              ]}
              certLink="https://drive.google.com/file/d/16nMIVjdJ6DRTmnaGtmMl9iKLoVyq0FPd/view?usp=sharing"
              t={t}
            />
            <ExperienceCard
              title="Batch Representative"
              org="SRC Club — CSE Department"
              period="Jul 2025 – Apr 2026"
              status="completed"
              bullets={[
                "Acted as a bridge between students and faculty, representing batch concerns and coordinating feedback effectively across the department.",
                "Organized and coordinated departmental events, workshops, and programs alongside club members throughout the academic year.",
              ]}
              certLink="https://drive.google.com/file/d/1infjjX64pAhqa4L-TiCEoin-RmtCn9eu/view?usp=sharing"
              t={t}
            />
          </div>
        </div>
      </Section>

      {/* ── Certifications ── */}
      <Section id="certifications" style={{ background: t.bgAlt }}>
        <SectionTitle t={t} sub="Credentials">Certifications</SectionTitle>
        <CertList t={t} />
      </Section>

      {/* ── Achievements ── */}
      <Section id="achievements">
        <SectionTitle t={t} sub="Milestones">Achievements</SectionTitle>
        <AchievementGrid t={t} />
      </Section>

      {/* ── Contact ── */}
      <Section id="contact" style={{ background: t.bgAlt }}>
        <div style={{ textAlign: "center", maxWidth: 520, margin: "0 auto" }}>
          <SectionTitle t={t} sub="Let's Connect">Contact</SectionTitle>
          <p className="serif" style={{ fontSize: 16, lineHeight: 1.9, color: t.textSub, marginBottom: 36, fontStyle: "italic" }}>
            Open to ML/AI internships, research collaborations, and interesting projects. I reply fast — drop me an email.
          </p>
          <a
            href={`mailto:${LINKS.email}`}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`,
              color: "#fff", textDecoration: "none",
              fontSize: 14, fontWeight: 700, padding: "14px 28px", borderRadius: 14,
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: `0 6px 24px rgba(99,102,241,0.35)`,
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(99,102,241,0.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(99,102,241,0.35)"; }}
          >
            <EmailIcon size={17} /> {LINKS.email}
          </a>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 28 }}>
            {[
              { icon: <GithubIcon size={18} />, href: LINKS.github },
              { icon: <LinkedinIcon size={18} />, href: LINKS.linkedin },
              { icon: <KaggleIcon size={18} />, href: LINKS.kaggle },
            ].map(({ icon, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{
                padding: 12, borderRadius: 12, border: `1px solid ${t.border}`,
                color: t.textSub, textDecoration: "none", transition: "all 0.2s",
                display: "flex", alignItems: "center", background: t.surface,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.color = t.accent; e.currentTarget.style.background = t.surfaceHov; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textSub; e.currentTarget.style.background = t.surface; }}
              >{icon}</a>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Footer ── */}
      <footer style={{
        textAlign: "center", padding: "28px 16px", fontSize: 11,
        color: t.textSub, borderTop: `1px solid ${t.border}`,
        background: t.bg,
      }}>
        <span className="mono">Built with React — Ashok Kumar Malineni © 2026</span>
      </footer>
    </div>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────────────────── */

function SocialLink({ href, icon, label, t }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target={href.startsWith("mailto") ? "_self" : "_blank"} rel="noopener noreferrer"
      style={{
        display: "flex", alignItems: "center", gap: 7,
        fontSize: 12, fontWeight: 600, padding: "9px 18px", borderRadius: 12,
        border: `1px solid ${hov ? t.accent : t.border}`,
        color: hov ? t.accent : t.textSub,
        background: hov ? t.surfaceHov : t.surface, textDecoration: "none",
        transition: "all 0.2s", transform: hov ? "translateY(-2px)" : "none",
        boxShadow: hov ? `0 6px 20px ${t.glow}` : "none",
        letterSpacing: "0.03em",
      }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      {icon} {label}
    </a>
  );
}

function SkillsGrid({ t }) {
  const ref = useReveal(true);
  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 16 }}>
      {SKILLS.map(({ cat, items, icon }) => (
        <SkillCard key={cat} cat={cat} items={items} icon={icon} t={t} />
      ))}
    </div>
  );
}

function SkillCard({ cat, items, icon, t }) {
  const [hov, setHov] = useState(false);
  return (
    <div className="stagger-child" style={{
      padding: 20, borderRadius: 16,
      border: `1px solid ${hov ? t.accent : t.border}`,
      background: hov ? t.surfaceHov : t.surface,
      transition: "transform 0.22s, box-shadow 0.22s, border-color 0.22s, background 0.22s",
      transform: hov ? "translateY(-4px)" : "none",
      boxShadow: hov ? `0 10px 30px ${t.glow}` : "none",
    }}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h3 className="mono" style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: t.accent }}>
          {cat}
        </h3>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {items.map((item) => (
          <span key={item} className="mono" style={{
            fontSize: 11, padding: "3px 9px", borderRadius: 7,
            background: t.bgAlt, color: t.textSub, border: `1px solid ${t.border}`,
            transition: "color 0.2s",
          }}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectsGrid({ t }) {
  const ref = useReveal(true);
  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 20 }}>
      {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} t={t} />)}
    </div>
  );
}

function ProjectCard({ project, t }) {
  const { title, stack, desc, link, color } = project;
  const [hov, setHov] = useState(false);
  return (
    <div className="stagger-child" style={{
      padding: 24, borderRadius: 18,
      border: `1px solid ${hov ? color + "55" : t.border}`,
      background: t.surface, display: "flex", flexDirection: "column",
      transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s",
      transform: hov ? "translateY(-5px)" : "none",
      boxShadow: hov ? `0 16px 40px ${color}22` : "none",
      position: "relative", overflow: "hidden",
    }}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      {/* Color accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${color}, ${color}88)`,
        opacity: hov ? 1 : 0.4, transition: "opacity 0.25s",
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, gap: 12, marginTop: 8 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: t.text }}>{title}</h3>
        <a href={link} target="_blank" rel="noopener noreferrer" style={{
          flexShrink: 0, padding: "6px 8px", borderRadius: 8,
          border: `1px solid ${t.border}`, color: t.textSub,
          textDecoration: "none", display: "flex", alignItems: "center",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textSub; }}
        ><LinkIcon size={13} /></a>
      </div>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: t.textSub, flex: 1, marginBottom: 18 }}>{desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {stack.map((s) => (
          <span key={s} className="mono" style={{
            fontSize: 10, padding: "3px 8px", borderRadius: 6,
            background: `${color}15`, color: color,
            border: `1px solid ${color}30`,
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function ExperienceCard({ title, org, period, status, bullets, certLink, t }) {
  return (
    <div style={{
      padding: "26px 30px", borderRadius: 18,
      border: `1px solid ${t.border}`, background: t.surface,
      position: "relative",
    }}>
      {/* Timeline dot */}
      <div style={{
        position: "absolute", left: -44, top: 28,
        width: 16, height: 16, borderRadius: "50%",
        background: `linear-gradient(135deg, #6366f1, #a78bfa)`,
        border: `3px solid ${t.bg}`,
        boxShadow: "0 0 0 2px #6366f1",
      }} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 18 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: t.text, marginBottom: 4 }}>{title}</h3>
          <p style={{ fontSize: 13, fontWeight: 700, background: `linear-gradient(135deg, #6366f1, #a78bfa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{org}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <span className="mono" style={{
            fontSize: 11, padding: "5px 12px", borderRadius: 999,
            background: t.bgAlt, border: `1px solid ${t.border}`, color: t.textSub,
          }}>{period}</span>
          {status === "completed" && (
            <span className="mono" style={{
              fontSize: 10, padding: "3px 10px", borderRadius: 999,
              background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
              color: "#22c55e",
            }}>✓ Completed</span>
          )}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {bullets.map((b, i) => (
          <div key={i} style={{ display: "flex", gap: 12, fontSize: 13, color: t.textSub, lineHeight: 1.75 }}>
            <span style={{
              width: 20, height: 20, borderRadius: 6, flexShrink: 0,
              background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, color: "#6366f1", fontWeight: 700, marginTop: 2,
            }}>{i + 1}</span>
            {b}
          </div>
        ))}
      </div>
      {certLink && (
        <a href={certLink} target="_blank" rel="noopener noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: 6, marginTop: 18,
          fontSize: 12, fontWeight: 700, padding: "7px 14px", borderRadius: 9,
          background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)",
          color: "#6366f1", textDecoration: "none", transition: "all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99,102,241,0.18)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(99,102,241,0.1)"; }}
        >
          <LinkIcon size={11} /> View Certificate
        </a>
      )}
    </div>
  );
}

function CertList({ t }) {
  const ref = useReveal(true);
  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {CERTIFICATIONS.map(({ name, issuer, link }, i) => (
        <CertCard key={name} name={name} issuer={issuer} link={link} index={i} t={t} />
      ))}
    </div>
  );
}

function CertCard({ name, issuer, link, index, t }) {
  const [hov, setHov] = useState(false);
  const colors = ["#6366f1", "#a78bfa", "#ec4899", "#f59e0b", "#10b981"];
  const c = colors[index % colors.length];
  return (
    <div className="stagger-child" style={{
      display: "flex", alignItems: "center", gap: 18,
      padding: "18px 22px", borderRadius: 14,
      border: `1px solid ${hov ? c + "55" : t.border}`,
      background: t.surface, transition: "all 0.22s",
      boxShadow: hov ? `0 6px 24px ${c}18` : "none",
      transform: hov ? "translateX(4px)" : "none",
    }}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: `${c}18`, border: `1px solid ${c}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16,
      }}>🎖️</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: t.text, lineHeight: 1.4 }}>{name}</p>
        <p className="mono" style={{ fontSize: 11, color: t.textSub, marginTop: 3 }}>{issuer}</p>
      </div>
      <a href={link} target="_blank" rel="noopener noreferrer" style={{
        flexShrink: 0, display: "flex", alignItems: "center", gap: 6,
        fontSize: 12, fontWeight: 700, padding: "7px 14px", borderRadius: 9,
        background: `${c}15`, border: `1px solid ${c}40`,
        color: c, textDecoration: "none", transition: "all 0.2s", whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = `${c}28`; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = `${c}15`; }}
      >
        View <LinkIcon size={11} />
      </a>
    </div>
  );
}

function AchievementGrid({ t }) {
  const ref = useReveal(true);
  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 18 }}>
      {ACHIEVEMENTS.map(({ label, highlight, desc, link, icon, color }) => (
        <AchievementCard key={label} label={label} highlight={highlight} desc={desc} link={link} icon={icon} color={color} t={t} />
      ))}
    </div>
  );
}

function AchievementCard({ label, highlight, desc, link, icon, color, t }) {
  const [hov, setHov] = useState(false);
  return (
    <div className="stagger-child" style={{
      padding: "24px 22px", borderRadius: 18,
      border: `1px solid ${hov ? color + "55" : t.border}`,
      background: t.surface, transition: "all 0.25s",
      transform: hov ? "translateY(-5px)" : "none",
      boxShadow: hov ? `0 14px 36px ${color}22` : "none",
      position: "relative", overflow: "hidden",
    }}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      {/* Glow splash */}
      <div style={{
        position: "absolute", top: -30, right: -30, width: 100, height: 100,
        borderRadius: "50%", background: `${color}18`,
        opacity: hov ? 1 : 0, transition: "opacity 0.3s",
      }} />
      <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: t.textMid, display: "block", marginBottom: 4 }}>{label}</span>
        <span style={{
          display: "inline-block", fontSize: 18, fontWeight: 800,
          background: `linear-gradient(135deg, ${color}, ${color}cc)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>{highlight}</span>
      </div>
      <p className="mono" style={{ fontSize: 11, color: t.textSub, lineHeight: 1.7, marginBottom: link ? 14 : 0 }}>{desc}</p>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: 5,
          fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 8,
          background: `${color}15`, border: `1px solid ${color}35`,
          color: color, textDecoration: "none", transition: "all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = `${color}28`; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = `${color}15`; }}
        >
          View Proof <LinkIcon size={10} />
        </a>
      )}
    </div>
  );
}