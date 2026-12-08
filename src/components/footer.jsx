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
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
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

          <div className="footer-socials">
            <span>Instagram</span>
            <span>Facebook</span>
          </div>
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

        {/* Contact information */}
        <div className="footer-contacts">
          <h3>Dove trovarci</h3>

          <p>Provincia di Trapani, Sicilia</p>
          <p>info@vitelibere.example</p>
          <p>+39 XXX XXX XXXX</p>

          <Link to="/contacts">Contattaci</Link>

          <p className="footer-demo-note">
            Recapiti dimostrativi
          </p>
        </div>

      </div>

      {/* Copyright and project credits */}
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Vite Libere</span>

        <span className="footer-separator">·</span>

        <span>
          Un progetto promosso dalla cooperativa VinFree
        </span>

        <span className="footer-separator">·</span>

        <span>
          Sito web realizzato dal team JENIALI
        </span>
      </div>
    </footer>
  );
}