import icon from '../assets/icon-zunna.png';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <img src={icon} alt="Zunna" />
          <span className="wordmark">zunna <span className="sub">CREATIVE STUDIO</span></span>
        </div>
        <p className="credit">© 2026 Zunna Creative Studio — hecho con cariño (y mucho café)</p>
      </div>
    </footer>
  );
}
