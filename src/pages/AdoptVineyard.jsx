import { useState } from "react";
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

// TODO: replace the placeholder answers with your real ones.
const faqs = [
  { q: "Posso regalare l'abbonamento a qualcuno?", a: "Risposta da completare." },
  { q: "Quando ricevo le bottiglie?", a: "Risposta da completare." },
  { q: "Posso visitare la vigna anche al di fuori della vendemmia?", a: "Risposta da completare." },
];

const empty = { plot_id: "", full_name: "", email: "", message: "" };

export default function AdoptVineyard() {
  const { data: plots, loading, error } = useSupabaseQuery((db) =>
    db.from("vineyard_plots").select("*").eq("available", true).order("name")
  );
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: "idle", message: "" });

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
      setStatus({ state: "error", message: `Invio non riuscito: ${error.message}` });
    } else {
      setStatus({ state: "success", message: "Richiesta inviata. Ti scriveremo presto." });
      setForm(empty);
    }
  }

  return (
    <div className="cream-page">
      {/* Hero */}
      <section className="adopt-hero" style={{ backgroundImage: `url(${HERO_IMAGE})` }}>
        <div className="adopt-hero-text">
          <h1>Adotta un vigna</h1>
          <p>
            Sostieni la nostra cooperativa, vivi la vigna da protagonista e fai crescere un progetto
            di legalità, lavoro e rinascita.
          </p>
        </div>
      </section>

      <div className="wrap">
        {/* Club */}
        <section className="adopt-club">
          <div className="adopt-club-text">
            <h2 className="serif">Il Club di Vite Libere</h2>
            <p>
              Un abbonamento annuale che ti lega a uno dei nostri filari e ti permette di seguire da
              vicino la vita in vigna, sostenendo concretamente il nostro progetto sociale in Sicilia.
            </p>
          </div>
          <div className="adopt-price">
            <LeafIcon size={64} strokeWidth={1} className="adopt-price-leaf" />
            <div>
              <p className="adopt-price-amount">150 € / anno</p>
              <p className="adopt-price-note">IVA inclusa</p>
              <a className="btn" href="#aderisci">
                Aderisci al Club →
              </a>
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

        {/* Sign-up form (saves to the "adoptions" table) */}
        <section id="aderisci" className="block adopt-join">
          <h2 className="section-title">Aderisci al Club</h2>

          {!isSupabaseConfigured && <p className="muted">Collega Supabase per caricare i filari.</p>}
          {loading && <p className="muted">Caricamento dei filari…</p>}
          {error && <p className="error">Impossibile caricare i filari: {error}</p>}
          {isSupabaseConfigured && !loading && !error && plots.length === 0 && (
            <p className="muted">Nessun filare disponibile al momento.</p>
          )}

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Filare
              <select name="plot_id" value={form.plot_id} onChange={update} required>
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
              <input name="full_name" value={form.full_name} onChange={update} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={update} required />
            </label>
            <label>
              Messaggio (facoltativo)
              <textarea name="message" rows="4" value={form.message} onChange={update} />
            </label>
            <button className="btn" disabled={status.state === "sending"}>
              {status.state === "sending" ? "Invio in corso…" : "Invia richiesta"}
            </button>
            {status.state === "success" && <p className="success">{status.message}</p>}
            {status.state === "error" && <p className="error">{status.message}</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
