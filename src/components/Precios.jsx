import { paquetes } from '../data/content';

export default function Precios() {
  return (
    <section id="precios" className="precios">
      <div className="container">
        <div className="precios-intro">
          <p className="section-kicker" style={{ color: 'var(--verde)' }}>paquetes</p>
          <h2 className="section-heading" style={{ marginBottom: 14 }}>Planes pensados para cada etapa</h2>
          <p className="section-sub">
            Los precios son punto de partida — cada proyecto se cotiza según su alcance.
            ¿Necesitas algo distinto? Armamos propuestas a la medida.
          </p>
        </div>
        <div className="precios-grid">
          {paquetes.map((pk) => (
            <div
              key={pk.nombre}
              className="pricing-card"
              style={{
                '--pk-fondo': pk.fondo,
                '--pk-texto': pk.texto,
                '--pk-sombra': pk.sombra,
                '--pk-giro': pk.giro,
                '--pk-check': pk.check,
                '--pk-cta-fondo': pk.ctaFondo,
                '--pk-cta-texto': pk.ctaTexto,
              }}
            >
              {pk.destacado && <span className="pricing-badge">★ más pedido</span>}
              <h3>{pk.nombre}</h3>
              <p className="pricing-para">{pk.para}</p>
              <div className="pricing-price">
                <span className="amount">{pk.precio}</span>
                <span className="unit">USD / desde</span>
              </div>
              <div className="pricing-includes">
                {pk.incluye.map((item) => (
                  <div className="item" key={item}>
                    <span className="check" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a href="#contacto" className="pricing-cta">Lo quiero</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
