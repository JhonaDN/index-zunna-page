import { piezas } from '../data/content';

export default function Portafolio() {
  return (
    <section id="portafolio" className="portafolio">
      <div className="container">
        <div className="portafolio-header">
          <div style={{ maxWidth: 560 }}>
            <p className="section-kicker" style={{ color: 'var(--ambar)' }}>portafolio</p>
            <h2 className="section-heading">Trabajos que hablan por sí solos</h2>
          </div>
          <a href="#contacto" className="portafolio-cta-link">¿Te gusta lo que ves? Hablemos →</a>
        </div>
        <div className="portafolio-grid">
          {piezas.map((p) => (
            <div key={p.id} className="pieza" style={{ '--p-giro': p.giro }}>
              <div className="pieza-frame" style={{ '--p-color': p.color }}>
                {/* Reemplaza este placeholder por <img src="..." alt="..." /> cuando tengas la imagen final */}
                <p className="placeholder-text">{p.placeholder}</p>
              </div>
              <div className="pieza-meta">
                <span className="pieza-nombre">{p.nombre}</span>
                <span className="pieza-cat" style={{ '--p-color': p.color }}>{p.cat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
