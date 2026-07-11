import icon from '../assets/icon-zunna.png';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div>
          <p className="hero-kicker">✦ estudio creativo ✦</p>
          <h1>
            Tu marca merece verse tan bien como{' '}
            <span className="highlight">la imaginas</span>
          </h1>
          <p className="hero-lede">
            Diseñamos identidades, contenido y sitios web con personalidad. Nada de
            plantillas: solo trabajo hecho a la medida de tu proyecto.
          </p>
          <div className="hero-actions">
            <a href="#contacto" className="btn-primary">Empecemos tu proyecto →</a>
            <a href="#portafolio" className="btn-secondary">Ver trabajos</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-art-blob" />
          <img src={icon} alt="Ícono Zunna" />
          <div className="hero-arc-pink" />
          <div className="hero-arc-amber" />
          <p className="hero-note">← ¡hola! somos zunna</p>
        </div>
      </div>
    </section>
  );
}
