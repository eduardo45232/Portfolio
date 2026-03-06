import "./About.css";

const techs = ["HTML", "CSS", "JavaScript", "React"];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-grid">

        {/* Left — texto */}
        <div className="about-left">
          <p className="about-eyebrow">Sobre mim</p>


          <h2 className="about-heading">
            EDUARDO<br />
            <span>MOISÉS</span>
          </h2>

          <p className="about-bio">
            Transformo código em algo limpo, funcional e com propósito.
            Sou apaixonado por programação e acredito que um bom código
            não é só aquele que funciona — é o que qualquer um consegue ler,
            entender e evoluir.
          </p>

          <div className="about-divider" />

          <div className="about-techs">
            <p className="about-techs-label">Stack</p>
            <ul className="about-techs-list">
              {techs.map((t) => (
                <li key={t} className="about-tech-item">
                  <span className="about-tech-dot" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right — card visual */}
        <div className="about-right">
          <div className="about-card">
            <div className="about-card-noise" />

            <div className="about-card-top">
              <span className="about-card-tag">Desenvolvedor Frontend</span>
            </div>

            <div className="about-card-center">
              <div className="about-avatar">
                <span>EM</span>
              </div>
            </div>

            <div className="about-card-bottom">
              <div className="about-stat">
                <span className="about-stat-value">+1</span>
                <span className="about-stat-label">Anos de estudo</span>
              </div>
              <div className="about-stat-divider" />
              <div className="about-stat">
                <span className="about-stat-value">4</span>
                <span className="about-stat-label">Tecnologias</span>
              </div>
              <div className="about-stat-divider" />
              <div className="about-stat">
                <span className="about-stat-value">∞</span>
                <span className="about-stat-label">Linhas de código</span>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="about-badge">
            <span className="about-badge-dot" />
            Disponível para projetos
          </div>
        </div>

      </div>
    </section>
  );
}