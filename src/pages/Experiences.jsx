import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useSupabaseQuery } from "../hooks/useSupabaseQuery";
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

function formatPrice(experience) {
  if (experience.price_type === "quote") {
    return "Su richiesta";
  }

  const price = `${Number(experience.price).toLocaleString("it-IT")} €`;

  if (experience.price_type === "couple") {
    return `${price} per due`;
  }

  if (experience.price_type === "student") {
    return `${price} a studente`;
  }

  if (experience.name === "Eventi in vigna") {
    return `${price} con calice`;
  }

  return price;
}

const emptyForm = {
  booking_date: "",
  participants: "",
  full_name: "",
  email: "",
  phone: "",
  notes: "",
};

function buttonLabel(experience) {
  if (experience.price_type === "quote") {
    return "Richiedi preventivo";
  }

  if (experience.price_type === "student") {
    return "Richiedi informazioni";
  }

  if (experience.name === "Eventi in vigna") {
    return "Richiedi informazioni";
  }

  return "Prenota";
}

export default function Experiences() {
  const { data: experiences, loading, error } = useSupabaseQuery((db) =>
    db
      .from("experiences")
      .select("*")
      .eq("active", true)
      .order("id")
  );

  const [selected, setSelected] = useState(null);
const [form, setForm] = useState(emptyForm);
const [status, setStatus] = useState({
  state: "idle",
  message: "",
});

function openBooking(experience) {
  setSelected(experience);

  setForm({
    ...emptyForm,
    participants: experience.min_participants,
  });

  setStatus({ state: "idle", message: "" });
}

function closeBooking() {
  setSelected(null);
}

useEffect(() => {
  if (!selected) return;

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const handleEscape = (e) => {
    if (e.key === "Escape") setSelected(null);
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", handleEscape);
  };
}, [selected]);

const update = (e) =>
  setForm((f) => ({
    ...f,
    [e.target.name]: e.target.value,
  }));

const total = selected && selected.price_type !== "quote"
  ? Number(selected.price) *
    Number(form.participants) /
    (selected.price_type === "couple" ? 2 : 1)
  : null;

const today = new Date();
const openingDate = "2028-04-01";

const todayDate = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

const minDate = todayDate > openingDate
  ? todayDate
  : openingDate;

async function handleSubmit(e) {
  e.preventDefault();

  if (!selected || status.state === "sending") return;

  const participants = Number(form.participants);
  const month = Number(form.booking_date.split("-")[1]);

  if (form.booking_date < minDate) {
    setStatus({
      state: "error",
      message: `Seleziona una data a partire dal ${minDate.split("-").reverse().join("/")}.`,    });
    return;
  }

  if (
    (selected.start_month && month < selected.start_month) ||
    (selected.end_month && month > selected.end_month)
  ) {
    setStatus({
      state: "error",
      message: `L'esperienza è disponibile nel seguente periodo: ${selected.availability}.`,
    });
    return;
  }

  if (
    selected.price_type === "couple" &&
    participants % 2 !== 0
  ) {
    setStatus({
      state: "error",
      message: "Questa esperienza è prenotabile per coppie.",
    });
    return;
  }

  setStatus({ state: "sending", message: "" });

  try {
    const { error } = await supabase
      .from("experience_bookings")
      .insert({
        ...form,
        experience_id: selected.id,
        participants,
        is_demo: true,
        });
    if (error) throw error;

    setStatus({
      state: "success",
      message: "Hai appena provato in anteprima il nostro sistema di prenotazione. Le esperienze enoturistiche saranno disponibili da aprile 2028. Non vediamo l'ora di accoglierti tra i nostri filari!",
    });
  } catch (error) {
    console.error(error);

    setStatus({
      state: "error",
      message: "Non è stato possibile inviare la richiesta. Riprova più tardi.",
    });
  }
}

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

      <div className="experiences-disclaimer">
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
    <path d="M12 14v4M10 16h4" />
  </svg>

    <div>
        <h2>Ti aspettiamo da aprile 2028!</h2>
        <p>
        Le esperienze enoturistiche saranno disponibili a partire
        da aprile 2028, al termine dei lavori di recupero degli
        spazi aziendali. Nel frattempo, scopri le nostre attività
        e prova in anteprima il sistema di prenotazione.
        </p>
    </div>
    </div>

      {/* Loading and error messages */}
      {loading && (
        <p className="muted">Caricamento delle esperienze…</p>
      )}

      {error && (
        <p className="error">
          Impossibile caricare le esperienze. Riprova più tardi.
        </p>
      )}

      {!loading && !error && experiences.length === 0 && (
        <p className="muted">
          Nessuna esperienza disponibile al momento.
        </p>
      )}

      {/* Experience cards */}
      <div className="experiences-grid">
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.id}>

            <img
              src={experience.image_url}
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
                  {formatPrice(experience)}
                </span>
              </div>
              
                <button
                type="button"
                className="btn experience-book-btn"
                onClick={() => openBooking(experience)}
            >
                {buttonLabel(experience)}
            </button>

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

      {/* Experience booking modal */}
        {selected && (
        <div
            className="adopt-modal-overlay"
            onClick={closeBooking}
        >
            <div
            className="adopt-modal experience-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            onClick={(e) => e.stopPropagation()}
            >
            <div className="adopt-modal-header">
                <h2 id="experience-modal-title">
                {selected.name}
                </h2>

                <p>{formatPrice(selected)}</p>

                <button
                type="button"
                className="adopt-modal-close"
                aria-label="Chiudi"
                onClick={closeBooking}
                >
                ×
                </button>
            </div>

            <div className="adopt-modal-body">

                {status.state === "success" ? (
                <div className="experience-confirmation">
                    <h2>Simulazione completata!</h2>

                    <p>{status.message}</p>

                    <p className="adopt-modal-note">
                    Nessuna prenotazione effettiva è stata effettuata.
                    </p>

                    <button
                    type="button"
                    className="btn"
                    onClick={closeBooking}
                    >
                    Chiudi
                    </button>
                </div>
                ) : (
                <>
                    <p className="adopt-modal-intro">
                    {selected.availability}
                    </p>

                    <form className="form" onSubmit={handleSubmit}>
                    <label>
                        Data desiderata
                        <input
                        type="date"
                        name="booking_date"
                        min={minDate}
                        value={form.booking_date}
                        onChange={update}
                        required
                        />
                    </label>

                    <label>
                        {selected.price_type === "student"
                        ? "Numero di studenti"
                        : "Numero di partecipanti"}

                        <input
                        type="number"
                        name="participants"
                        min={selected.min_participants}
                        max={selected.max_participants ?? undefined}
                        step={selected.price_type === "couple" ? 2 : 1}
                        value={form.participants}
                        onChange={update}
                        required
                        />
                    </label>

                    <label>
                        Nome e cognome
                        <input
                        name="full_name"
                        value={form.full_name}
                        onChange={update}
                        required
                        />
                    </label>

                    <label>
                        Email
                        <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={update}
                        required
                        />
                    </label>

                    <label>
                        Telefono
                        <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={update}
                        required
                        />
                    </label>

                    <label>
                        Note (facoltative)
                        <textarea
                        name="notes"
                        rows="3"
                        value={form.notes}
                        onChange={update}
                        />
                    </label>

                    {total !== null && (
                        <div className="experience-total">
                        <span>Totale previsto</span>
                        <strong>
                            {total.toLocaleString("it-IT", {
                            style: "currency",
                            currency: "EUR",
                            })}
                        </strong>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn"
                        disabled={status.state === "sending"}
                    >
                        {status.state === "sending"
                            ? "Simulazione in corso…"
                            : "Simula prenotazione"}
                    </button>

                    {status.state === "error" && (
                        <p className="error">{status.message}</p>
                    )}
                    </form>

                    <p className="adopt-modal-note">
                        Questa è una simulazione dimostrativa.
                        Utilizza esclusivamente dati di prova.
                        Nessuna prenotazione reale o pagamento
                        verrà effettuato.
                    </p>
                </>
                )}

            </div>
            </div>
        </div>
        )}

    </section>
  );
}