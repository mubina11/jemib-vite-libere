import { Link } from "react-router-dom";
import { TargetIcon, ScaleIcon, UsersIcon, LeafIcon, AwardIcon } from "../components/Icons.jsx";

// Put your own photos in /public/images using these file names (or change the paths here).
const HERO_IMAGE = "/images/vineyard.jpg";
const STORY_IMAGE = "/images/grapes.jpg";

const values = [
  {
    Icon: ScaleIcon,
    title: "Legalità",
    text: "Coltiviamo una terra liberata dalla criminalità, per un'economia più giusta.",
  },
  {
    Icon: UsersIcon,
    title: "Inclusione",
    text: "Creiamo opportunità concrete di lavoro e reinserimento sociale per persone in condizione di fragilità.",
  },
  {
    Icon: LeafIcon,
    title: "Sostenibilità",
    text: "Produciamo vino biologico nel rispetto dell'ambiente e del territorio.",
  },
  {
    Icon: AwardIcon,
    title: "Qualità",
    text: "Vini autentici, espressione di una terra ricca di storia, impegno e rinascita.",
  },
];

export default function Home() {
  return (
    <>
      <div
        className="home-hero-image"
        role="img"
        aria-label="Vigneti al tramonto con un casale in pietra"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />

      <section className="home-intro">
        <p className="eyebrow">VITELIBERE</p>
        <h1>La libertà non si compra, si assapora.</h1>
        <p>
          Vino biologico, terre restituite alla legalità e nuove prospettive di vita. Dalla Sicilia,
          coltiviamo un futuro diverso.
        </p>
        <Link className="btn" to="/about">
          Scopri il progetto
        </Link>
      </section>

      <section className="home-mission">
        <div className="home-mission-inner">
          <TargetIcon size={64} strokeWidth={1.3} />
          <div className="home-mission-text">
            <h2>La nostra missione</h2>
            <p>
              Restituire valore a un territorio segnato dalla criminalità organizzata, recuperando{" "}
              <strong>dodici ettari</strong> di terra in provincia di Trapani e trasformandoli in
              un'opportunità di riscatto, inclusione e lavoro attraverso la viticoltura biologica.
            </p>
          </div>
        </div>
      </section>

      <section className="home-story">
        <div className="home-story-inner">
          <div>
            <h2>La nostra storia</h2>
            <p>
              Vite Libera è un progetto promosso da <strong>VinLiber</strong>, cantina sociale attiva
              dal 2008 tra Siena e Grosseto, che da anni unisce qualità enologica, sostenibilità e
              valore sociale.
            </p>
            <p>
              Oggi questa esperienza si amplia in Sicilia, con il recupero di un terreno di{" "}
              <strong>dodici ettari</strong> confiscato alla criminalità organizzata, per dare vita a
              una realtà che produce vino biologico e crea nuove opportunità di lavoro per persone in
              condizione di fragilità.
            </p>
          </div>
          <div
            className="home-story-image"
            role="img"
            aria-label="Grappolo d'uva nera su un tralcio"
            style={{ backgroundImage: `url(${STORY_IMAGE})` }}
          />
        </div>
      </section>

      <section className="home-values">
        <div className="home-values-inner">
          <h2 className="home-values-title">I nostri valori</h2>
          <div className="home-values-grid">
            {values.map(({ Icon, title, text }) => (
              <div key={title} className="home-value">
                <Icon size={44} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
