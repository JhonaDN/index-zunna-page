import logo from '../assets/zunna-logo-principal-fondo-claro.png';

export default function Header() {
  return (
    <header className="site-header">
      <nav className="site-nav container">
        <a href="#inicio" className="logo-link">
          <img src={logo} alt="Zunna Creative Studio" />
        </a>
        <div className="nav-links">
          <a href="#servicios" className="navlink">Servicios</a>
          <a href="#proceso" className="navlink">Proceso</a>
          <a href="#portafolio" className="navlink">Portafolio</a>
          <a href="#precios" className="navlink">Precios</a>
          <a href="#contacto" className="nav-cta">Hablemos</a>
        </div>
      </nav>
    </header>
  );
}
