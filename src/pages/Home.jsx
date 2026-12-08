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
  <div className="home-hero">
    <div
      className="home-hero-image"
      role="img"
      aria-label="Vigneti al tramonto con un casale in pietra"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    />

    <section className="home-intro">
      <p className="eyebrow">VITELIBERE</p>
      <h1>La libertà si coltiva, la felicità si gusta.</h1>
      <p>
        Vino biologico, terre restituite alla legalità e nuove prospettive di vita. Dalla Sicilia,
        coltiviamo un futuro diverso.
      </p>
      <a className="btn" href="#missione">
        Scopri il progetto
      </a>
    </section>
  </div>

      <section className="home-mission" id="missione">
        <div className="home-mission-inner">
          <div className="home-mission-text">
            <h2>La nostra missione</h2>
            <p>
              Crediamo in un'agricoltura capace di generare valore
              non solo economico, ma anche umano e sociale.
              Vogliamo dimostrare che qualità, sostenibilità e
              responsabilità possono crescere insieme, costruendo
              un futuro in cui il lavoro sia uno strumento di
              dignità e il vino un simbolo di cambiamento.
            </p>
          </div>
        </div>
      </section>

      <section className="home-story">
        <h2 className="home-story-title">La nostra storia</h2>
        <div className="home-story-inner">
          <div>
            <p>
            Tra le colline della provincia di Trapani, dove un tempo la
            criminalità organizzata esercitava il proprio potere, oggi prende
            forma un nuovo progetto di speranza e cambiamento. È qui che nasce
            Vite Libere, un'iniziativa della cooperativa <strong>VinFree</strong> che
            vuole restituire valore a <strong>dodici ettari di terreno confiscati
            alla mafia</strong>, trasformandoli in un luogo di crescita, lavoro
            e rinascita.
          </p>

          <p>
            Crediamo che, così come una terra può tornare a dare frutti,
            anche le persone possano trovare una nuova strada. Per questo
            vogliamo offrire <strong>opportunità di formazione e lavoro</strong> a
            chi affronta un percorso di reinserimento sociale, accompagnandolo
            verso un futuro di dignità e autonomia.
          </p>

          <p>
            Attraverso la coltivazione sostenibile della vite e la produzione
            etica di vino, uniamo la tradizione del territorio siciliano al
            valore della legalità e dell'inclusione. Ogni nostra bottiglia
            vuole essere il simbolo di <strong>una terra riconquistata, di una
            seconda possibilità e di un futuro costruito insieme.</strong>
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
