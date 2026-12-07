import { UsersIcon, SproutIcon, CapIcon, HandshakeIcon } from "../components/Icons.jsx";

// Put your photos in /public/images with these names (or change the paths).
const TEAM_IMAGE = "/images/worker.jpg";
const NETWORK_IMAGE = "/images/casale.jpg";
const GALLERY = [
  { src: "/images/gallery-1.jpg", alt: "Potatura delle viti" },
  { src: "/images/gallery-2.jpg", alt: "Botti in cantina" },
  { src: "/images/gallery-3.jpg", alt: "Grappolo d'uva nera" },
  { src: "/images/gallery-4.jpg", alt: "Vigneto al tramonto" },
];

const people = [
  {
    Icon: UsersIcon,
    title: "Il team operativo",
    text: "Gestisce la cooperativa, coordina le attività e mantiene i rapporti con il territorio.",
  },
  {
    Icon: SproutIcon,
    title: "I lavoratori",
    text: "Persone che, attraverso il lavoro in vigna e la formazione, costruiscono un nuovo percorso di vita.",
  },
  {
    Icon: CapIcon,
    title: "I tutor",
    text: "Accompagnano il reinserimento professionale, con formazione pratica e supporto quotidiano.",
  },
];

export default function About() {
  return (
    <div className="cream-page">
      <div
        className="team-banner"
        role="img"
        aria-label="Il gruppo di Vite Libere nel vigneto al tramonto"
        style={{ backgroundImage: `url(${TEAM_IMAGE})` }}
      />

      <div className="wrap">
        <header className="team-intro">
          <h1 className="section-title">Chi siamo</h1>
          <p>
            Le persone che fanno vivere ogni giorno Vite Libere: competenze diverse, un obiettivo
            comune.
          </p>
        </header>

        <section className="team-network">
          <div
            className="team-network-image"
            role="img"
            aria-label="Il casale di Vite Libere"
            style={{ backgroundImage: `url(${NETWORK_IMAGE})` }}
          />
          <div className="team-network-text">
            <h2 className="serif">Una rete di persone</h2>
            <p>
              Vite Libere è una cooperativa sociale che unisce l'esperienza di professionisti del
              settore agricolo, tutor formativi, lavoratori in percorso di reinserimento e partner del
              territorio. Insieme diamo valore ai terreni confiscati, trasformandoli in opportunità
              concrete.
            </p>
          </div>
        </section>

        <section className="block">
          <h2 className="section-title">Le persone del progetto</h2>
          <div className="feature-grid cols-3">
            {people.map(({ Icon, title, text }) => (
              <div key={title} className="feature">
                <Icon size={44} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="team-together">
          <HandshakeIcon size={72} strokeWidth={1.2} />
          <div className="team-together-text">
            <h2 className="serif">Insieme per il territorio</h2>
            <p>
              Collaboriamo con scuole, associazioni, enti e realtà locali che condividono i nostri
              valori di legalità, inclusione e sviluppo sostenibile.
            </p>
          </div>
        </section>

        <div className="team-gallery">
          {GALLERY.map((g) => (
            <div
              key={g.src}
              className="rounded-image"
              role="img"
              aria-label={g.alt}
              style={{ backgroundImage: `url(${g.src})` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
