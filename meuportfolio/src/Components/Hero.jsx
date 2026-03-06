import { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="hero-section" id="home">
      {/* Custom cursor glow */}
      <div className="hero-cursor" ref={cursorRef} />

      {/* Background elements */}
      <div className="hero-bg-grid" />
      <div className="hero-bg-glow hero-bg-glow--1" />
      <div className="hero-bg-glow hero-bg-glow--2" />
      <div className="hero-noise" />

      {/* Top bar */}
      <div className="hero-topbar">
        <div className="hero-status">
          <span className="hero-status-dot" />
          Disponível para novos projetos
        </div>
        <p className="hero-location">São Paulo, BR</p>
      </div>

      {/* Main content */}
      <div className="hero-content">
        <div className="hero-tag-row">
          <span className="hero-tag">Frontend Developer</span>
          <span className="hero-tag-line" />
          <span className="hero-tag hero-tag--muted">React · JS · CSS</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line hero-title-line--1">
            <em>Código</em>
          </span>
          <span className="hero-title-line hero-title-line--2">
            limpo,
          </span>
          <span className="hero-title-line hero-title-line--3">
            interfaces
          </span>
          <span className="hero-title-line hero-title-line--4">
            <span className="hero-title-outline">que marcam.</span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-bio">
            Olá, sou <strong>Eduardo Moisés</strong> — transformo
            requisitos em código limpo e experiências visuais que ficam
            na memória.
          </p>

          <div className="hero-actions">
            <a className="hero-btn hero-btn--primary" href="#project">
              Ver projetos
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a className="hero-btn hero-btn--ghost" href="#contact">
              Contato
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <span className="hero-scroll-label">scroll</span>
      </div>

      {/* Side counter */}
      <div className="hero-side-stats">
        <div className="hero-side-stat">
          <span className="hero-side-value">04</span>
          <span className="hero-side-label">Projetos</span>
        </div>
        <div className="hero-side-divider" />
        <div className="hero-side-stat">
          <span className="hero-side-value">+1</span>
          <span className="hero-side-label">Anos de Estudos</span>
        </div>
      </div>
    </section>
  );
}