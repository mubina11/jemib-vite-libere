const experiences = [
  {
    name: "Terra Liberata",
    image: "/images/terra-liberata.webp",
    description: "75 minuti tra i filari con chi li coltiva, tre vini e assaggi trapanesi.",
    availability: "Tutti i giorni · IT, EN, DE, FR",
    price: "24 €",
  },
  {
    name: "Cunzato al tramonto",
    image: "/images/cunzato.webp",
    description: "Due vini e pane cunzato preparato sul momento. Musica dal vivo il venerdì, da giugno a settembre.",
    availability: "Musica dal vivo: giugno – settembre",
    price: "28 €",
  },
  {
    name: "Picnic Libero",
    image: "/images/picnic.webp",
    description: "Un cesto di prodotti dei beni confiscati, una bottiglia di vino e un sentiero con audioguida.",
    availability: "Aprile – ottobre",
    price: "76 € per due",
  },
  {
    name: "Vigna sotto le stelle",
    image: "/images/stelle.webp",
    description: "Tre vini, cena fredda e osservazione del cielo con telescopi e astrofili, nelle notti senza luna.",
    availability: "Maggio – settembre",
    price: "35 €",
  },
  {
    name: "Vendemmia della ripartenza",
    image: "/images/vendemmia.webp",
    description: "Una mattina di raccolta su filari dedicati, pranzo freddo e una bottiglia con etichetta personalizzata.",
    availability: "Periodo della vendemmia",
    price: "45 €",
  },
  {
    name: "La terra che restituisce",
    image: "/images/scuole.webp",
    description: "Laboratorio in campo, testimonianza sui beni confiscati e merenda.",
    availability: "Per le scuole",
    price: "9 € a studente",
  },
  {
    name: "Un giorno da vignaioli",
    image: "/images/team-building.webp",
    description: "Volontariato d'impresa e team building, con pranzo e degustazione.",
    availability: "Gruppi di 12–30 persone",
    price: "Su richiesta",
  },
  {
    name: "Eventi in vigna",
    image: "/images/eventi.webp",
    description: "Cantine Aperte, Calici di Stelle e festa di fine vendemmia.",
    availability: "Eventi speciali",
    price: "15 € con calice",
  },
];

const services = [
  {
    title: "Prenotazioni online",
    text: "Organizza la tua esperienza in vigna.",
  },
  {
    title: "Navetta Libera",
    text: "Partenze da Trapani e Marsala.",
  },
  {
    title: "Aperti 7 giorni su 7",
    text: "In italiano, inglese, tedesco e francese.",
  },
  {
    title: "Regala un'esperienza",
    text: "Il buono regalo «Regala una vendemmia».",
  },
];

export default function Experiences() {
  return (
    <section className="page experiences-page">

      {/* Page introduction */}
      <img
        className="catalogue-intro-image"
        src="/images/esperienze.webp"
        alt="Vigneti siciliani al tramonto"
      />

      <h1>Esperienze in vigna</h1>

      <p className="experiences-intro">
        Visite, degustazioni e momenti speciali tra i nostri filari,
        per scoprire la Sicilia autentica e il valore del nostro progetto.
      </p>

      {/* Experience cards */}
      <div className="experiences-grid">
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.name}>

            <img
              src={experience.image}
              alt={experience.name}
              loading="lazy"
            />

            <div className="experience-content">
              <h2>{experience.name}</h2>

              <p>{experience.description}</p>

              <div className="experience-bottom">
                <span className="experience-availability">
                  {experience.availability}
                </span>

                <span className="experience-price">
                  {experience.price}
                </span>
              </div>
            </div>

          </article>
        ))}
      </div>

      <p className="experiences-price-note">
        Prezzi a persona, IVA inclusa, salvo dove diversamente indicato.
      </p>

      {/* Additional services */}
      <section className="experiences-services">
        {services.map((service) => (
          <div className="experience-service" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </section>

    </section>
  );
}