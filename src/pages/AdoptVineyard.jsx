import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { useSupabaseQuery } from "../hooks/useSupabaseQuery";
import {
  LeafIcon,
  BottlesIcon,
  TagIcon,
  PlayIcon,
  GrapeIcon,
  ArrowRightIcon,
} from "../components/Icons.jsx";

// Put your photos in /public/images with these names (or change the paths).
const HERO_IMAGE = "/images/vigna.jpg";
const IMPACT_IMAGE = "/images/impatto.jpg";

const includes = [
  {
    Icon: BottlesIcon,
    title: "6 bottiglie all'anno",
    text: "Sei bottiglie della Tenuta Vite Libere, con i nostri vini biologici.",
  },
  {
    Icon: TagIcon,
    title: "Targhetta personalizzata",
    text: "Una targhetta con il tuo nome sul filare adottato.",
  },
  {
    Icon: PlayIcon,
    title: "Diario digitale via QR code",
    text: "Foto e video di stagione per seguire la crescita della tua vigna.",
  },
  {
    Icon: GrapeIcon,
    title: "Invito alla vendemmia",
    text: "Partecipa alla vendemmia e scopri il nostro lavoro sul campo.",
  },
];

const steps = [
  { title: "Aderisci al Club", text: "Scegli il Club «Adotta un filare» e completa l'adesione." },
  { title: "Segui la tua vigna", text: "Ricevi aggiornamenti esclusivi con foto e video." },
  { title: "Vivi l'esperienza", text: "Ricevi le tue bottiglie e l'invito alla vendemmia." },
];

const faqs = [
  {
    q: "Quanto dura l'abbonamento e quanto costa?",
    a: "L'abbonamento al Club «Adotta un filare» ha durata annuale e un costo di 150 €, IVA inclusa.",
  },
  {
    q: "Quali vini riceverò con l'abbonamento?",
    a: "Ogni anno riceverai sei bottiglie della linea Tenuta di Vite Libere.",
  },
  {
    q: "Come posso seguire la crescita del mio filare?",
    a: "Potrai accedere a un diario digitale tramite QR code, con foto e video stagionali che raccontano la crescita del tuo filare.",
  },
  {
    q: "Il mio filare sarà riconoscibile?",
    a: "Sì, sul filare adottato verrà posizionata una targhetta personalizzata con il tuo nome.",
  },
  {
    q: "Posso visitare la vigna anche al di fuori della vendemmia?",
    a: "Sì, Vite Libere propone visite, degustazioni e altre attività durante l'anno. Puoi consultare le proposte nella pagina Esperienze in vigna.",
  },
];
const empty = { plot_id: "", full_name: "", email: "", message: "" };

export default function AdoptVineyard() {
  const { data: plots, loading, error } = useSupabaseQuery((db) =>
    db.from("vineyard_plots").select("*").eq("available", true).order("name")
  );
  const [form, setForm] = useState(empty);
const [status, setStatus] = useState({ state: "idle", message: "" });
const [modalOpen, setModalOpen] = useState(false);

useEffect(() => {
  if (!modalOpen) return;

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const handleEscape = (e) => {
    if (e.key === "Escape") setModalOpen(false);
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", handleEscape);
  };
}, [modalOpen]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setStatus({ state: "error", message: "Supabase non è collegato." });
      return;
    }
    setStatus({ state: "sending", message: "" });
    const { error } = await supabase.from("adoptions").insert({
      ...form,
      plot_id: Number(form.plot_id),
    });
    if (error) {
  if (
    error.code === "23505" ||
    error.message.includes("Filare non disponibile")
  ) {
    setStatus({
      state: "error",
      message: "Il filare selezionato è già in fase di adozione. Ti invitiamo a sceglierne un altro.",
    });
  } else {
    setStatus({
      state: "error",
      message: "Non è stato possibile inviare la richiesta. Riprova più tardi.",
    });
  }
} else {
      setStatus({ state: "success", message: "Richiesta inviata. Ti scriveremo presto." });
      setForm(empty);
    }
  }

  return (
    <div className="adopt-page">
  <div className="page">

    {/* Page introduction */}
    <img
      className="catalogue-intro-image"
      src={HERO_IMAGE}
      alt="Vigneti di Vite Libere"
    />

    <h1>Adotta un filare</h1>

        {/* Club introduction */}
        <section className="adopt-club">
          <div className="adopt-club-text">
            <p>
              Con il Club «Adotta un filare» entri a far parte della nostra
              vigna, seguendone da vicino la crescita durante le stagioni.
              Attraverso un abbonamento annuale sostieni concretamente
              la nostra cooperativa e contribuisci a un progetto di
              legalità, lavoro e rinascita in Sicilia.
            </p>
          </div>

          <div className="adopt-price">
            <div>
              <p className="adopt-price-amount">150 € / anno</p>
              <p className="adopt-price-note">IVA inclusa</p>
              <button
                type="button"
                className="btn"
                onClick={() => setModalOpen(true)}
              >
                Aderisci al Club →
              </button>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="block">
          <h2 className="section-title">Cosa comprende</h2>
          <div className="feature-grid">
            {includes.map(({ Icon, title, text }) => (
              <div key={title} className="feature">
                <Icon size={40} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="steps">
          <h2 className="section-title">Come funziona</h2>
          <ol className="steps-list">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-number" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                {i < steps.length - 1 && <ArrowRightIcon className="step-arrow" size={24} />}
              </li>
            ))}
          </ol>
        </section>

        {/* Impact */}
        <section className="adopt-impact">
          <div
            className="rounded-image"
            role="img"
            aria-label="Casale in pietra tra i vigneti al tramonto"
            style={{ backgroundImage: `url(${IMPACT_IMAGE})` }}
          />
          <div>
            <h2 className="serif">Un impatto concreto</h2>
            <p>
              Con il tuo sostegno aiuti a mantenere la nostra vigna biologica, a creare opportunità di
              lavoro e formazione per persone in percorso di reinserimento e a valorizzare beni
              confiscati alla criminalità.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="block faq">
          <h2 className="section-title">Domande frequenti</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        {/* Adoption modal */}
        {modalOpen && (
          <div
            className="adopt-modal-overlay"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="adopt-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="adopt-modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="adopt-modal-header">
                <h2 id="adopt-modal-title">Aderisci al Club</h2>
                <p>Adotta un filare · 150 € / anno</p>

                <button
                  type="button"
                  className="adopt-modal-close"
                  aria-label="Chiudi"
                  onClick={() => setModalOpen(false)}
                >
                  ×
                </button>
              </div>

              <div className="adopt-modal-body">
                <p className="adopt-modal-intro">
                  Entra a far parte della nostra vigna e contribuisci
                  al progetto Vite Libere.
                </p>

                {loading && (
                  <p className="muted">Caricamento dei filari…</p>
                )}

                {error && (
                  <p className="error">
                    Impossibile caricare i filari.
                  </p>
                )}

                {!loading && !error && plots.length === 0 && (
                  <p className="muted">
                    Nessun filare disponibile al momento.
                  </p>
                )}

                <form className="form" onSubmit={handleSubmit}>
                  <label>
                    Filare
                    <select
                      name="plot_id"
                      value={form.plot_id}
                      onChange={update}
                      required
                    >
                      <option value="" disabled>
                        Scegli un filare
                      </option>
                      {plots.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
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
                    Messaggio (facoltativo)
                    <textarea
                      name="message"
                      rows="3"
                      value={form.message}
                      onChange={update}
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn"
                    disabled={
                      status.state === "sending" ||
                      loading ||
                      !!error ||
                      plots.length === 0 ||
                      !isSupabaseConfigured
                    }
                  >
                    {status.state === "sending"
                      ? "Invio in corso…"
                      : "Invia richiesta"}
                  </button>

                  {status.state === "success" && (
                    <p className="success">{status.message}</p>
                  )}

                  {status.state === "error" && (
                    <p className="error">{status.message}</p>
                  )}
                </form>

                <p className="adopt-modal-note">
                  L'invio della richiesta non comporta alcun pagamento.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
