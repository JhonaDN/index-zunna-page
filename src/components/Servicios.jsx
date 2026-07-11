import { servicios } from '../data/content';

export default function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <div className="container">
        <div className="servicios-intro">
          <p className="section-kicker" style={{ color: 'var(--rosa)' }}>nuestros servicios</p>
          <h2 className="section-heading">Todo lo que tu marca necesita, en un solo estudio</h2>
        </div>
        <div className="servicios-grid">
          {servicios.map((s) => (
            <div
              key={s.titulo}
              className="service-card"
              style={{ '--sc-color': s.color, '--sc-giro': s.giro }}
            >
              <div className="service-card-tab" />
              <h3>{s.titulo}</h3>
              <p>{s.desc}</p>
              <p className="service-card-tags">{s.tags}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
