import { fases } from '../data/content';

export default function Proceso() {
  return (
    <section id="proceso" className="proceso">
      <div className="container">
        <div className="proceso-intro">
          <p className="section-kicker" style={{ color: 'var(--verde)' }}>cómo trabajamos</p>
          <h2 className="section-heading">Un proceso claro, sin sorpresas</h2>
        </div>
        <div className="proceso-grid">
          {fases.map((f) => (
            <div key={f.num} className="fase-card" style={{ '--f-giro': f.giro }}>
              <span className="fase-num" style={{ '--f-color': f.color }}>{f.num}</span>
              <h3>{f.titulo}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
