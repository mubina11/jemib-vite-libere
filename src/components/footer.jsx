import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* Brand and project description */}
        <div className="footer-brand">
          <Link
            className="footer-logo"
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
            VITE LIBERE
         </Link>
          <p className="footer-slogan">
            La libertà si coltiva, la felicità si gusta.
          </p>
          <p>
            Vino biologico, legalità e inclusione sociale.
            Dalla Sicilia, coltiviamo un futuro diverso.
          </p>
        </div>

        {/* Navigation links */}
        <div className="footer-navigation">
          <h3>Esplora</h3>
          <nav aria-label="Navigazione footer">
            <Link to="/catalogue">I nostri vini</Link>
            <Link to="/adopt">Adotta un filare</Link>
            <Link to="/experiences">Esperienze in vigna</Link>
            <Link to="/about">Chi siamo</Link>
            <Link to="/contacts">Contatti</Link>
          </nav>
        </div>

        {/* Contact information and social media */}
        <div className="footer-contacts">
          <h3>Dove trovarci</h3>
          <p>Trapani, Sicilia</p>
          <Link to="/contacts">Contattaci</Link>

          <h3>Seguici</h3>
          <div className="footer-socials">
            <span>Instagram</span>
            <span>Facebook</span>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <p>© {new Date().getFullYear()} Vite Libere</p>
      </div>

      {/* Project promoter */}
      <div className="footer-promoter">
        <p>Un progetto promosso dalla cooperativa VinFree</p>
        <p>Sito web realizzato dal team JENIALI</p>      </div>
    </footer>
  );
}