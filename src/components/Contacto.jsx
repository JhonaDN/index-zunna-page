import { contactos } from '../data/content';

export default function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <div className="container">
        <div className="contacto-box">
          <div className="contacto-box-circle" />
          <div>
            <p className="contacto-kicker">¡escríbenos!</p>
            <h2>¿Te gusta lo que ves? Empecemos a trabajar</h2>
            <p className="contacto-lede">
              Cuéntanos tu idea y te respondemos con una propuesta clara, sin compromiso.
            </p>
            <a href="#contacto" className="contacto-cta">Escríbenos por WhatsApp</a>
          </div>
          <div className="contacto-list">
            {contactos.map((c) => (
              <div key={c.canal} className="contacto-item" style={{ '--c-giro': c.giro }}>
                <span className="contacto-item-tab" style={{ '--c-color': c.color }} />
                <div>
                  <p className="canal">{c.canal}</p>
                  <p className="valor">{c.valor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
