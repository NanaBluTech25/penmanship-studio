import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const TIKTOK_URL = "https://www.tiktok.com/@penmanship.studio?_r=1&_t=ZT-97SeeOBJbxO";

const TEMPLATES = [
  {
    name: "Cursive Foundations Pack",
    desc: "Lowercase & uppercase letterform drills, connector strokes, and a 14-day warm-up tracker.",
    price: "$9",
    tag: "Beginner",
    ref: "foundations",
  },
  {
    name: "Everyday Script Workbook",
    desc: "Practice sheets built around real words and short sentences, so you're writing — not just looping.",
    price: "$14",
    tag: "Intermediate",
    ref: "everyday",
  },
  {
    name: "Signature & Flourish Set",
    desc: "Monoline flourishes, signature practice grids, and envelope-address templates for finishing touches.",
    price: "$12",
    tag: "Advanced",
    ref: "signature",
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function HandwrittenHero() {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="hero-script-wrap" aria-label="Write it beautifully">
      <svg viewBox="0 0 920 220" className="hero-script-svg" role="img">
        <text x="10" y="150" className={`hero-script-text ${drawn ? "is-drawn" : ""}`}>
          Write it beautifully.
        </text>
      </svg>
    </div>
  );
}

function PaperLines() {
  return (
    <div className="paper-lines" aria-hidden="true">
      <div className="paper-line" />
      <div className="paper-line" />
      <div className="paper-line" />
      <div className="paper-line" />
      <div className="paper-margin" />
    </div>
  );
}

function NavBar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <span className="nav-mark">PenmanShip Studio</span>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#templates">Templates</a>
          <a href="#follow">Follow</a>
        </nav>
      </div>
    </header>
  );
}

function TemplateCard({ t, index }) {
  const [ref, inView] = useInView(0.15);
  const href = `${TIKTOK_URL}&ref=${t.ref}`;
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`card ${inView ? "card-in" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="card-top">
        <span className="card-tag">{t.tag}</span>
        <span className="card-price">{t.price}</span>
      </div>
      <h3 className="card-title">{t.name}</h3>
      <p className="card-desc">{t.desc}</p>
      <span className="card-cta">Get this template →</span>
    </a>
  );
}

export default function App() {
  const [aboutRef, aboutIn] = useInView(0.2);
  const [templatesRef] = useInView(0.1);

  return (
    <div className="page">
      <NavBar />

      <section className="hero">
        <PaperLines />
        <p className="eyebrow">PenmanShip Studio — taught by Tonya Batts</p>
        <HandwrittenHero />
        <p className="hero-sub">
          Cursive isn't old-fashioned — it's a skill, and like any skill, it can
          be learned one stroke at a time. PenmanShip Studio teaches proper
          penmanship through guided practice, not just pretty worksheets.
        </p>
        <div className="hero-row">
          <a href="#templates" className="btn-primary">Browse templates ↓</a>
          <span className="founder-line">
            Founded by <strong>Tonya Batts</strong>
          </span>
        </div>
      </section>

      <section className="about" id="about">
        <div className="section" style={{ padding: "64px 28px" }}>
          <p className="section-label">The Studio</p>
          <h2 className="section-title">
            Good handwriting is a practice, not a talent.
          </h2>
          <div className={`about-grid ${aboutIn ? "in" : ""}`} ref={aboutRef}>
            <div className="about-body">
              <p>
                Tonya Batts started PenmanShip Studio after watching how much
                confidence people gained the moment their handwriting started
                to look like their own — legible, connected, and consistent.
              </p>
              <p>
                Every template is built the way Tonya teaches in person: start
                with the shape of the letter, then the connector stroke, then
                the rhythm of writing it again and again until it's automatic.
                No gimmicks — just paper, pencil, and repetition done right.
              </p>
            </div>
            <p className="pull-quote">
              "You don't need better handwriting genes.
              You need better practice sheets."
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="templates" ref={templatesRef}>
        <p className="section-label">Digital Templates</p>
        <h2 className="section-title">
          Downloadable practice sheets, built for real progress.
        </h2>
        <div className="cards">
          {TEMPLATES.map((t, i) => (
            <TemplateCard t={t} index={i} key={t.name} />
          ))}
        </div>
        <p className="templates-note">
          Each template links out to PenmanShip Studio on TikTok — follow there for the download and launch details.
        </p>
      </section>

      <section className="follow section" id="follow">
        <h2 className="section-title">Practice along with the Studio.</h2>
        <p className="follow-sub">
          New letterforms, drills, and behind-the-scenes practice tips —
          posted regularly on TikTok.
        </p>
        <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="btn-light">
          Follow @penmanship.studio
        </a>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} PenmanShip Studio · Founded by Tonya Batts
      </footer>
    </div>
  );
}
