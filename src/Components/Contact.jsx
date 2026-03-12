import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        {/* Header */}
        <div className="contact-header">
          <p className="contact-eyebrow">Contato</p>
          <h2 className="contact-heading">
            VAMOS<br /><span>TRABALHAR</span><br />JUNTOS
          </h2>
          <p className="contact-sub">
            Tem um projeto em mente? Me manda uma mensagem —
            eu respondo rápido.
          </p>
        </div>

        {/* Form + info */}
        <div className="contact-grid">

          {/* Form */}
          <div className="contact-form-wrap">
            {!sent ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label className="contact-label">Nome</label>
                  <input
                    className="contact-input"
                    type="text"
                    name="name"
                    placeholder="Seu nome"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">E-mail</label>
                  <input
                    className="contact-input"
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">Mensagem</label>
                  <textarea
                    className="contact-input contact-textarea"
                    name="message"
                    placeholder="Conte sobre o seu projeto..."
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                  />
                </div>

                <button className="contact-btn" type="submit">
                  <span>Enviar mensagem</span>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            ) : (
              <div className="contact-success">
                <div className="contact-success-icon">✓</div>
                <p className="contact-success-title">Mensagem enviada!</p>
                <p className="contact-success-sub">Obrigado, {form.name}. Retorno em breve.</p>
              </div>
            )}
          </div>

          {/* Info lateral */}
          <div className="contact-info">
            <div className="contact-info-block">
              <p className="contact-info-label">E-mail</p>
              <a className="contact-info-value" href="mailto: eduardomoisesilva@gmail.com">
                eduardomoisesilva@gmail.com
              </a>
            </div>

            <div className="contact-info-block">
              <p className="contact-info-label">Localização</p>
              <p className="contact-info-value">São Paulo, Brasil</p>
            </div>

            <div className="contact-info-block">
              <p className="contact-info-label">Redes</p>
              <div className="contact-socials">
                <a className="contact-social-link" href="https://github.com/eduardo45232" target="_blank" rel="noreferrer">
                  GitHub
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
                <a className="contact-social-link" href="https://linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="contact-availability">
              <span className="contact-avail-dot" />
              Disponível para projetos
            </div>
          </div>

        </div>
      </div>

      {/* Footer line */}
      <div className="contact-footer">
        <p className="contact-footer-text">
          &copy;Desenvolvido por <span>Eduardo Moisés</span> · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}