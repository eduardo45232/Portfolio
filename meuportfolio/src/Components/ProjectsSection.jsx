import { useState, useRef } from "react";
import "./ProjectsSection.css";

const projects = [
  {
    id: 1,
    category: "MOBILE & WEB",
    title: "Calculadora de Orçamento Freelancer",
    description: "ferramenta que ajuda novos desenvolvedores a calcularem o Orçamento de Projetos de forma profissional.",
    tags: ["React Native","JavaScript"],
    color: "#00e5cc",
    bg: "linear-gradient(135deg, #0a1628 0%, #0d2a2a 100%)",
    accent: "#00e5cc",
    year: "2026",
  },
  {
    id: 2,
    category: "MOBILE & WEB",
    title: "Operadores em C#",
    description: "Sintaxe Básica em C# convertendo Celsius para Fahrenheit",
    tags: ["C#"],
    color: "#ff6b35",
    bg: "linear-gradient(135deg, #1a0a00 0%, #2a1200 100%)",
    accent: "#ff6b35",
    year: "2025",
  },
  {
    id: 3,
    category: "MOBILE & WEB",
    title: " Formulario com API",
    description: "Configurei um formulário para enviar os dados usando a API",
    tags: ["HTML", "CSS"],
    color: "#c8f060",
    bg: "linear-gradient(135deg, #0a1400 0%, #111a00 100%)",
    accent: "#c8f060",
    year: "2025",
  },

  {
    id: 4,
    category: "MOBILE & WEB",
    title: "Agenda Médica",
    description: "Eu desenvolvi um site de agendamento médico que permite aos pacientes marcar consultas de forma rápida e prática pela internet",
    tags: ["HTML", "CSS", "Bootstrap"],
    color: "#a78bfa",
    bg: "linear-gradient(135deg, #0d0a1a 0%, #160f2e 100%)",
    accent: "#a78bfa",
    year: "2025",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
    trackRef.current.classList.add("dragging");
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    trackRef.current.scrollLeft = scrollLeft.current - walk;
    const cardWidth = 400;
    const idx = Math.round(trackRef.current.scrollLeft / cardWidth);
    setActive(Math.max(0, Math.min(idx, projects.length - 1)));
  };

  const onMouseUp = () => {
    isDragging.current = false;
    trackRef.current?.classList.remove("dragging");
  };

  const scrollTo = (i) => {
    setActive(i);
    trackRef.current.scrollTo({ left: i * 400, behavior: "smooth" });
  };

  return (
    <section className="ps-section" id="project">
        <div className="ps-header">
          <div>
            <p className="ps-eyebrow">Trabalhos selecionados</p>
            <h2 className="ps-heading">
              PRO<span>JETOS</span>
            </h2>
          </div>
          <p className="ps-count">0{projects.length} projetos</p>
        </div>

        <div
          className="ps-track-wrap"
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          <div className="ps-track">
            {projects.map((p) => (
              <div className="ps-card" key={p.id}>
                <div className="ps-card-bg" style={{ background: p.bg }} />
                <div className="ps-card-noise" />
                <div className="ps-card-overlay" />
                <div className="ps-card-content">
                  <div className="ps-card-top">
                    <span className="ps-card-cat">{p.category}</span>
                    <span className="ps-card-year">{p.year}</span>
                  </div>
                  <div className="ps-card-bottom">
                    <div className="ps-card-arrow">
                      <svg viewBox="0 0 24 24"><path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <h3 className="ps-card-title">{p.title}</h3>
                    <p className="ps-card-desc">{p.description}</p>
                    <div className="ps-card-tags">
                      {p.tags.map((t, i) => (
                        <span
                          key={t}
                          className="ps-card-tag"
                          style={{
                            background: `${p.accent}18`,
                            color: p.accent,
                            transitionDelay: `${i * 0.05}s`,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}


          </div>
        </div>

        <div className="ps-nav">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`ps-nav-dot ${i === active ? "active" : ""}`}
              onClick={() => scrollTo(i)}
            />
          ))}
          <div className="ps-nav-line" />
        </div>
      </section>
  );
}