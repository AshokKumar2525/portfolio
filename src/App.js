import { useState, useEffect, useRef } from "react";
import photo from "./assets/ASHOK.jpeg";
const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Achievements", "Certifications", "Contact"];
const ROLES = ["ML Engineer", "AI Engineer", "Backend Engineer", "Data Engineer", "Data Scientist"];

const LINKS = {
  linkedin: "https://www.linkedin.com/in/ashok025",
  github: "https://github.com/AshokKumar2525",
  leetcode: "https://leetcode.com/u/Ashok_Kumar_25/",
  email: "mailto:ashokkumarmalineni25@gmail.com",
  gssoc: "https://drive.google.com/file/d/16nMIVjdJ6DRTmnaGtmMl9iKLoVyq0FPd/view?usp=sharing",
  kaggle: "https://kaggle.com/ashokkumarmalineni",
};

const CERTS = [
  { name: "IBM Data Science Professional Certificate", provider: "Coursera / IBM", link: "https://drive.google.com/file/d/1u76E_PEv_zQXs3swA7NLbCyoTAc2KrHB/view?usp=sharing" },
  { name: "Machine Learning", provider: "Stanford / DeepLearning.AI · Coursera", link: "https://drive.google.com/file/d/18QqQpSd6SUPYP49IZ2Ww0kl7i0rl2fkI/view?usp=sharing" },
  { name: "AI Fundamentals", provider: "IBM SkillBuild", link: "https://drive.google.com/file/d/10ANvgD2nzT3BNJq9kd9hqUzYTXS7cV5w/view?usp=sharing" },
  { name: "Generative Models for Developers", provider: "Infosys Springboard", link: "https://drive.google.com/file/d/14XaWkYbJqwA1rO6JgIjP--RW04tM4xB4/view?usp=sharing" },
  { name: "AI Primer Certification", provider: "Infosys Springboard", link: "https://drive.google.com/file/d/196OIsYRSfzb5KE8xd_LTEb57rY0ldZ3E/view?usp=sharing" },
];

const ACHIEVEMENTS = [
  { icon: "🎓", title: "GATE 2026 DS&AI", sub: "AIR 4412 · Top 5% of ~80,000", link: "https://drive.google.com/file/d/15tqGIzfvH_1O9GICHDIWiAuxrHO-yviK/view?usp=sharing" },
  { icon: "🏆", title: "SIH 2025 Winner", sub: "Institute Winner · 100+ teams" },
  { icon: "🤖", title: "Flipkart GRiD 6.0", sub: "Semi-Finalist · Top 10% Nationally" },
  { icon: "⚡", title: "LeetCode Top 15%", sub: "800+ Problems Solved Globally" },
];

const SKILLS = {
  "AI / LLM": ["RAG", "LangChain", "LangGraph", "LLaMa", "Hugging Face", "Transformers", "OpenAI API", "FAISS"],
  "ML / CV": ["Scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "NLP"],
  "Backend": ["FastAPI", "Flask", "REST APIs", "WebSockets"],
  "Databases": ["Supabase", "Firebase", "PostgreSQL", "MongoDB", "MySQL", "Vector DBs"],
  "Infra & Tools": ["Docker", "Apache Airflow", "AWS", "Git", "Postman", "Jupyter"],
};

const SKILL_ICONS = {
  "RAG": "🔍", "LangChain": "🔗", "LangGraph": "🕸️", "LLaMa": "🦙", "Hugging Face": "🤗", "Transformers": "⚡", "OpenAI API": "🤖", "FAISS": "🗂️",
  "Scikit-learn": "🤖", "TensorFlow": "🧠", "PyTorch": "🔥", "OpenCV": "👁️", "NLP": "💬",
  "FastAPI": "🚀", "Flask": "🌶️", "REST APIs": "🌐", "WebSockets": "🔄",
  "Supabase": "🟢", "Firebase": "🔶", "PostgreSQL": "🐘", "MongoDB": "🍃", "MySQL": "🐬",
  "Docker": "🐳", "Apache Airflow": "🌊", "AWS": "☁️", "Git": "🔀", "Postman": "📮", "Jupyter": "📓",
};

const PROJECTS = [
  {
    title: "AutoStream — Conversational AI Lead Agent",
    stack: ["Python", "LangGraph", "Gemini 3.0 Flash", "FAISS", "FastAPI", "RAG", "WhatsApp API"],
    desc: "Stateful graph-based AI agent for lead generation with intent-based routing, RAG grounding, and automated CRM capture — deployed via WhatsApp webhook.",
    bullets: [
      "Designed LangGraph stateful agent with TypedDict schema tracking conversation history, user intent, and CRM data across multi-turn sessions.",
      "Built intent classification node routing: greeting → inquiry → high_intent, transitioning from FAQ answers to lead capture without breaking conversational flow.",
      "Developed custom RAG pipeline with FAISS + HuggingFace (all-MiniLM-L6-v2) to ground Gemini 3.0 Flash responses and prevent hallucinations.",
    ],
    metric: "Omnichannel-ready",
    color: "from-violet-600/20 to-indigo-600/20",
    accent: "#7c3aed",
    link: "https://github.com/AshokKumar2525/autostream-lead-agent",
  },
  {
    title: "Intelligent ETL Pipeline",
    stack: ["Python", "FastAPI", "Airflow", "PostgreSQL", "Docker", "Scikit-learn", "React"],
    desc: "Production-ready ETL pipeline ingesting APIs, PDFs, CSVs & streams with ML anomaly detection, SHAP explanations, drift monitoring, and a real-time React dashboard.",
    bullets: [
      "Ingests REST APIs, PDFs, CSVs, and streams with watermark-based fetching, automated schema detection, and semantic NLP extraction.",
      "Airflow TaskGroups for parallel 7-layer processing; 8+ services containerized with Docker Compose; 30+ FastAPI endpoints.",
      "Streams processing progress to React dashboard via WebSockets; includes ML anomaly detection, SHAP explanations, and drift monitoring.",
    ],
    metric: "30+ REST endpoints · Real-time WebSocket dashboard",
    color: "from-blue-600/20 to-cyan-600/20",
    accent: "#3b82f6",
    link: "https://github.com/AshokKumar2525/Intelligent-ETL-Pipeline",
  },
  {
    title: "GRID 6.0 Smart Vision",
    stack: ["Python", "OpenCV", "OCR", "Flask"],
    desc: "Real-time computer vision pipeline for brand detection, expiry date extraction, item counting, and freshness analysis with Flask REST backend.",
    bullets: [
      "Built CV pipeline achieving ~85% accuracy across 20+ product brands for brand detection, expiry OCR, item counting, and freshness scoring.",
      "Developed Flask REST backend integrating detection, OCR, and database storage for automated low-latency inventory monitoring.",
    ],
    metric: "~85% accuracy across 20+ brands",
    color: "from-purple-600/20 to-pink-600/20",
    accent: "#a855f7",
    link: "https://github.com/AshokKumar2525/GRID_6.0_SMART_VISION",
  },
  {
    title: "Offroad Semantic Segmentation",
    stack: ["Python", "PyTorch", "DeepLabV3+", "ResNet50", "Albumentations", "OpenCV"],
    desc: "Pixel-wise semantic segmentation of offroad desert scenes using DeepLabV3+ with a ResNet50 encoder, trained on synthetic imagery from the Duality Falcon dataset.",
    bullets: [
      "Classifies every pixel into 10 classes (Trees, Rocks, Sky, Dry Grass, Logs, etc.) at 512×512 resolution using DeepLabV3+ with ImageNet-pretrained ResNet50 backbone.",
      "Combined Lovász-Softmax + Focal loss (50/50) with CosineAnnealingLR and AdamW; rich augmentation pipeline",
      "Tackled class imbalance with WeightedRandomSampler; outputs RGB masks, comparisons, and per-class IoU bar charts.",
    ],
    metric: "10-class pixel segmentation · Duality Falcon dataset",
    color: "from-orange-600/20 to-amber-600/20",
    accent: "#f59e0b",
    link: "https://github.com/Masthan-Basha/duality-hackathon",
  },
  {
    title: "HireLens — Fake Job Detection",
    stack: ["Python", "NLP", "Random Forest", "SMOTE", "Flask"],
    desc: "NLP-powered fake job detection system using feature engineering and Random Forest, packaged as a deployable high-throughput web service.",
    bullets: [
      "Achieved 99% accuracy via NLP feature engineering and Random Forest; resolved class imbalance with SMOTE oversampling.",
      "Packaged full preprocessing-to-prediction pipeline as a Flask web service for high-throughput real-time classification.",
    ],
    metric: "99% accuracy · SMOTE class balancing",
    color: "from-emerald-600/20 to-teal-600/20",
    accent: "#10b981",
    link: "https://github.com/AshokKumar2525/Hirelens",
  },
];

/* ── Particles ── */
function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    let W = c.width = c.offsetWidth, H = c.height = c.offsetHeight;
    const pts = Array.from({ length: 55 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    let raf;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99,179,237,0.65)"; ctx.fill();
      });
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = `rgba(99,179,237,${.22 * (1 - d / 130)})`; ctx.lineWidth = .7; ctx.stroke(); }
      }));
      raf = requestAnimationFrame(draw);
    }
    draw();
    const ro = new ResizeObserver(() => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; });
    ro.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ── Fade-in ── */
function useFadeIn(threshold = .12) {
  const ref = useRef(null); const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current); return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function Section({ id, children, style = {} }) {
  const [ref, vis] = useFadeIn();
  return (
    <section id={id} ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(26px)", transition: "opacity .6s ease,transform .6s ease", ...style }}>
      {children}
    </section>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: -.5, margin: 0 }}>{children}</h2>
      <div style={{ width: 44, height: 3, background: "linear-gradient(90deg,#3b82f6,#6366f1)", borderRadius: 2, marginTop: 10 }} />
    </div>
  );
}

const S = {
  page: { background: "#080d1a", minHeight: "100vh", color: "#fff", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" },
  wrap: { maxWidth: 1060, margin: "0 auto", padding: "0 24px" },
  sec: { padding: "88px 24px" },
  secAlt: { padding: "88px 24px", background: "rgba(255,255,255,.022)" },
  card: { background: "rgba(13,20,38,.85)", border: "1px solid rgba(59,130,246,.14)", borderRadius: 16, padding: 28 },
  tag: (col = "#6366f1") => ({ padding: "3px 10px", background: `${col}18`, border: `1px solid ${col}33`, borderRadius: 20, fontSize: 11, color: "#a5b4fc", fontWeight: 600, whiteSpace: "nowrap" }),
  badge: { display: "flex", alignItems: "center", gap: 6, padding: "5px 11px", background: "rgba(59,130,246,.09)", border: "1px solid rgba(59,130,246,.18)", borderRadius: 20, fontSize: 12, color: "#cbd5e1", fontWeight: 500 },
};

/* ── Navbar ── */
function Navbar({ active }) {
  const [, setOpen] = useState(false);
  const scroll = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(8,13,26,.93)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(59,130,246,.12)" }}>
      <div style={{ ...S.wrap, height: 58, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span onClick={() => scroll("hero")} style={{ fontWeight: 800, fontSize: 17, color: "#3b82f6", cursor: "pointer", letterSpacing: -.3 }}>AKM<span style={{ color: "#6366f1" }}>.</span></span>
        <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scroll(l.toLowerCase())} style={{ padding: "5px 13px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, background: active === l.toLowerCase() ? "rgba(59,130,246,.16)" : "transparent", color: active === l.toLowerCase() ? "#93c5fd" : "#94a3b8", transition: "all .18s" }}>
              {l}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  const [ri, setRi] = useState(0); const [fade, setFade] = useState(true);
  useEffect(() => {
    const t = setInterval(() => { setFade(false); setTimeout(() => { setRi(i => (i + 1) % ROLES.length); setFade(true); }, 380); }, 2600);
    return () => clearInterval(t);
  }, []);
  const scroll = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", background: "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(59,130,246,.12) 0%,transparent 65%),linear-gradient(180deg,#080d1a 0%,#0a1020 100%)" }}>
      <Particles />
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "0 24px", maxWidth: 700 }}>
        <img
          src={photo}
          alt="Ashok Kumar Malineni"
          style={{
            width: 108,
            height: 108,
            borderRadius: "50%",
            margin: "0 auto 28px",
            display: "block",
            objectFit: "cover",
            border: "2.5px solid rgba(99,179,237,.35)",
            boxShadow: "0 0 40px rgba(59,130,246,.25), 0 0 0 6px rgba(59,130,246,.07)",
          }}
        />
        <p style={{ color: "#3b82f6", fontWeight: 700, fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>Computer Science · RGUKT RK Valley · B.Tech 2027</p>
        <h1 style={{ fontSize: "clamp(30px,5.5vw,54px)", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.08, marginBottom: 10, letterSpacing: -1.2 }}>
          Ashok Kumar Malineni
        </h1>
        <div style={{ height: 34, overflow: "hidden", marginBottom: 20 }}>
          <p style={{ fontSize: 19, fontWeight: 600, color: "#60a5fa", opacity: fade ? 1 : 0, transform: fade ? "translateY(0)" : "translateY(-10px)", transition: "all .32s ease", margin: 0 }}>
            {ROLES[ri]}
          </p>
        </div>
        <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.75, maxWidth: 500, margin: "0 auto 36px" }}>
          Building intelligent systems where data meets real-world impact.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scroll("projects")} style={{ padding: "11px 24px", borderRadius: 8, border: "none", fontWeight: 700, fontSize: 14, cursor: "pointer", background: "linear-gradient(135deg,#3b82f6,#6366f1)", color: "#fff", boxShadow: "0 4px 20px rgba(59,130,246,.35)" }}>View Projects</button>
          <a href={LINKS.github} target="_blank" rel="noreferrer" style={{ padding: "11px 24px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer", background: "transparent", color: "#3b82f6", border: "1.5px solid #3b82f6", textDecoration: "none", display: "inline-block" }}>GitHub</a>
          <button onClick={() => scroll("contact")} style={{ padding: "11px 24px", borderRadius: 8, border: "1.5px solid rgba(148,163,184,.25)", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "transparent", color: "#94a3b8" }}>Contact Me</button>
        </div>
        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
          {[{ l: "LinkedIn", h: LINKS.linkedin }, { l: "GitHub", h: LINKS.github }, { l: "LeetCode", h: LINKS.leetcode }, { l: "Email", h: LINKS.email }, { l: "Kaggle", h: LINKS.kaggle }].map(x => (
            <a key={x.l} href={x.h} target="_blank" rel="noreferrer" style={{ color: "#475569", fontSize: 13, fontWeight: 500, textDecoration: "none", borderBottom: "1px solid rgba(71,85,105,.4)", paddingBottom: 1, transition: "color .2s" }}>{x.l}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── About ── */
function About() {
  const stats = [{ val: "9.10", label: "B.Tech CGPA" }, { val: "9.96", label: "PUC CGPA" }, { val: "800+", label: "LeetCode Problems" }, { val: "AIR 4412", label: "GATE 2026 DS&AI" }];
  return (
    <Section id="about" style={S.sec}>
      <div style={S.wrap}>
        <SectionTitle>About Me</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "start" }}>
          <div>
            <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.85, margin: "0 0 16px" }}>
              I'm a Computer Science student at RGUKT RK Valley (B.Tech 2027), specializing in Machine Learning, AI and backend development. I build production-ready AI systems — from stateful LangGraph agents and intelligent ETL pipelines to computer vision applications — turning raw data into real-world solutions.
            </p>
            <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.85, margin: 0 }}>
              I am driven by building intelligent systems where data meets real-world impact, with a strong focus on the AI/ML and backend ecosystem. My expertise covers <span style={{ color: "#93c5fd", fontWeight: 600 }}>Python, FastAPI, Machine Learning, Deep Learning, Large Language Models (LLMs), RAG systems, LangChain, and Vector Databases</span>.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {stats.map(s => (
              <div key={s.label} style={{ background: "rgba(59,130,246,.07)", border: "1px solid rgba(59,130,246,.18)", borderRadius: 14, padding: "22px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#3b82f6", letterSpacing: -.5 }}>{s.val}</div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 5, fontWeight: 600, textTransform: "uppercase", letterSpacing: .8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Skills ── */
function Skills() {
  return (
    <Section id="skills" style={S.secAlt}>
      <div style={S.wrap}>
        <SectionTitle>Technical Skills</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 20 }}>
          {Object.entries(SKILLS).map(([grp, items]) => (
            <div key={grp} style={{ ...S.card, padding: 22 }}>
              <h3 style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", margin: "0 0 16px" }}>{grp}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {items.map(s => (
                  <span key={s} style={S.badge}><span style={{ fontSize: 13 }}>{SKILL_ICONS[s] || "💡"}</span>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Projects ── */
function ProjectCard({ p }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...S.card, borderColor: h ? `${p.accent}55` : "rgba(59,130,246,.14)", transform: h ? "translateY(-5px)" : "translateY(0)", transition: "all .25s", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>{p.title}</h3>
        <a href={p.link} target="_blank" rel="noreferrer" title="GitHub" style={{ color: "#475569", fontSize: 18, textDecoration: "none", flexShrink: 0, transition: "color .2s", paddingTop: 2 }}>
          ⬡
        </a>
      </div>
      <p style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>{p.desc}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 7 }}>
        {p.bullets.map((b, i) => (
          <li key={i} style={{ display: "flex", gap: 9, color: "#94a3b8", fontSize: 12.5, lineHeight: 1.65 }}>
            <span style={{ color: p.accent, marginTop: 2, flexShrink: 0 }}>▸</span>{b}
          </li>
        ))}
      </ul>
      <div style={{ background: `${p.accent}14`, border: `1px solid ${p.accent}30`, borderRadius: 8, padding: "7px 12px", fontSize: 12, color: "#93c5fd", fontWeight: 600 }}>
        📊 {p.metric}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
        {p.stack.map(t => <span key={t} style={S.tag(p.accent)}>{t}</span>)}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <Section id="projects" style={S.sec}>
      <div style={S.wrap}>
        <SectionTitle>Projects</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 22 }}>
          {PROJECTS.map(p => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </Section>
  );
}

/* ── Experience ── */
function Experience() {
  const bullets = [
    "Developed a real-time face accessory detection system using OpenCV and deep learning for live security workflows, with cooldown-based gTTS voice prompts, night-mode enhancement, tamper detection, and admin-configurable confidence thresholds.",
    "Designed NLP-based PDF extraction pipelines cutting manual preprocessing effort by ~60% via automated text and metadata parsing; built a collaborative filtering recommendation model from scratch.",
    "Contributed 13 merged pull requests across OpenCV, NLP, and ML repositories, enhancing core functionality and resolving critical bugs.",
  ];
  return (
    <Section id="experience" style={S.secAlt}>
      <div style={S.wrap}>
        <SectionTitle>Experience</SectionTitle>
        <div style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4, flexShrink: 0 }}>
            <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 0 4px rgba(59,130,246,.18)" }} />
            <div style={{ width: 2, flex: 1, background: "linear-gradient(180deg,rgba(59,130,246,.35),transparent)", marginTop: 6, minHeight: 120 }} />
          </div>
          <div style={{ ...S.card, flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
              <div>
                <h3 style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 700, margin: "0 0 4px" }}>Open Source Contributor</h3>
                <a href={LINKS.gssoc} target="_blank" rel="noreferrer" style={{ color: "#3b82f6", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>GirlScript Summer of Code ↗</a>
              </div>
              <span style={{ padding: "4px 13px", background: "rgba(59,130,246,.1)", border: "1px solid rgba(59,130,246,.22)", borderRadius: 20, fontSize: 12, color: "#93c5fd", fontWeight: 600, height: "fit-content" }}>Jul – Sep 2025</span>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {bullets.map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 10, color: "#94a3b8", fontSize: 14, lineHeight: 1.75 }}>
                  <span style={{ color: "#3b82f6", marginTop: 3, flexShrink: 0 }}>▸</span>{b}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 18 }}>
              {["OpenCV", "NLP", "ML", "Python", "gTTS", "PDF Extraction"].map(t => <span key={t} style={S.tag()}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Achievements ── */
function Achievements() {
  return (
    <Section id="achievements" style={S.sec}>
      <div style={S.wrap}>
        <SectionTitle>Achievements</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18 }}>
          {ACHIEVEMENTS.map(a => (
            <div key={a.title} style={{ ...S.card, textAlign: "center", padding: "28px 20px" }}>
              <div style={{ fontSize: 38, marginBottom: 14 }}>{a.icon}</div>
              <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700, margin: "0 0 8px" }}>{a.title}</h3>
              <p style={{ color: "#60a5fa", fontSize: 13, fontWeight: 500, margin: 0 }}>{a.sub}</p>
              {a.link && <a href={a.link} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 12, color: "#3b82f6", fontSize: 12, textDecoration: "none", fontWeight: 600 }}>View Certificate ↗</a>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Certifications ── */
function Certifications() {
  return (
    <Section id="certifications" style={S.secAlt}>
      <div style={S.wrap}>
        <SectionTitle>Certifications</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
          {CERTS.map(c => (
            <a key={c.name} href={c.link} target="_blank" rel="noreferrer" style={{ ...S.card, display: "flex", alignItems: "center", gap: 16, padding: "18px 22px", textDecoration: "none", transition: "border-color .2s", borderColor: "rgba(59,130,246,.14)" }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(59,130,246,.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🏅</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ color: "#e2e8f0", fontSize: 13.5, fontWeight: 600, lineHeight: 1.35, margin: "0 0 4px" }}>{c.name}</p>
                <p style={{ color: "#475569", fontSize: 12, margin: 0 }}>{c.provider}</p>
              </div>
              <span style={{ color: "#3b82f6", fontSize: 14, flexShrink: 0 }}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Contact ── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const contactLinks = [
    { icon: "✉️", label: "Email", val: "ashokkumarmalineni25@gmail.com", href: LINKS.email },
    { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/ashok025", href: LINKS.linkedin },
    { icon: "⬡", label: "GitHub", val: "github.com/AshokKumar2525", href: LINKS.github },
    { icon: "⚡", label: "LeetCode", val: "leetcode.com/u/Ashok_Kumar_25", href: LINKS.leetcode },
  ];
  return (
    <Section id="contact" style={S.sec}>
      <div style={S.wrap}>
        <SectionTitle>Get In Touch</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 40 }}>
          <div>
            <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.85, marginBottom: 28 }}>
              Open to internships, research collaborations, and exciting ML/AI projects. I'd love to connect!
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {contactLinks.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", ...S.card, textDecoration: "none", borderRadius: 10, transition: "border-color .2s" }}>
                  <span style={{ fontSize: 20 }}>{l.icon}</span>
                  <div>
                    <p style={{ color: "#475569", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 2px" }}>{l.label}</p>
                    <p style={{ color: "#cbd5e1", fontSize: 13, margin: 0 }}>{l.val}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div style={{ ...S.card, padding: 28 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "44px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <p style={{ color: "#60a5fa", fontSize: 17, fontWeight: 700, margin: "0 0 8px" }}>Message sent!</p>
                <p style={{ color: "#64748b", fontSize: 13 }}>I'll get back to you soon.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, margin: "0 0 4px" }}>Send a message</h3>
                {["name", "email"].map(f => (
                  <input key={f} type={f === "email" ? "email" : "text"} placeholder={f === "name" ? "Your Name" : "Your Email"} value={form[f]}
                    onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                    style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(59,130,246,.18)", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
                ))}
                <textarea rows={4} placeholder="Your message..." value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(59,130,246,.18)", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, resize: "vertical", fontFamily: "inherit", outline: "none" }} />
                <button onClick={() => { if (form.name && form.email && form.message) setSent(true); }}
                  style={{ padding: "12px", background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", borderRadius: 8, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(59,130,246,.3)" }}>
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── App ── */
export default function App() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const ids = ["hero", "about", "skills", "projects", "experience", "achievements", "certifications", "contact"];
    const obs = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); }, { threshold: .28, rootMargin: "-58px 0px -38% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <div style={S.page}>
      <Navbar active={active} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Certifications />
      <Contact />
      <footer style={{ textAlign: "center", padding: "28px 24px", borderTop: "1px solid rgba(59,130,246,.08)", color: "#334155", fontSize: 13 }}>
        © 2025 Ashok Kumar Malineni &nbsp;·&nbsp; Built with React
      </footer>
    </div>
  );
}