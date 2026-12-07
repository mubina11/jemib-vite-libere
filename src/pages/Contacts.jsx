import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const empty = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contacts() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({
    state: "idle",
    message: "",
  });

  const update = (e) =>
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isSupabaseConfigured) {
      setStatus({
        state: "error",
        message: "Il servizio non è momentaneamente disponibile.",
      });
      return;
    }

    setStatus({ state: "sending", message: "" });

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert(form);

      if (error) throw error;

      setStatus({
        state: "success",
        message: "Messaggio inviato correttamente!",
      });

      setForm(empty);
    } catch (error) {
      setStatus({
        state: "error",
        message: "Impossibile inviare il messaggio. Riprova più tardi.",
      });

      console.error(error);
    }
  }

  return (
    <section className="page contacts-page">
    <img
      className="catalogue-intro-image"
      src="/images/contatti.webp"
      alt="Casale immerso nei vigneti siciliani"
    />

    <h1>Contatti</h1>

      <p className="contacts-intro">
        Hai domande sui nostri vini, sulle esperienze in vigna
        o sul nostro progetto? Scrivici, saremo felici di aiutarti.
      </p>

      <div className="contacts-grid">

        {/* Contact information */}
        <aside className="contacts-info">
          <h2>I nostri recapiti</h2>

          <div className="contact-detail">
            <h3>Dove siamo</h3>
            <p>Sicilia, Italia</p>
          </div>

          <div className="contact-detail">
            <h3>Email</h3>
            <p>Indirizzo email da definire</p>
          </div>

          <div className="contact-detail">
            <h3>Telefono</h3>
            <p>Numero di telefono da definire</p>
          </div>

          <div className="contact-detail">
            <h3>Orari di apertura</h3>
            <p>Orari da definire</p>
          </div>

          <div className="contacts-social">
            <h3>Seguici sui social</h3>
            <p>Instagram · Facebook</p>
          </div>
        </aside>

        {/* Contact form */}
        <div className="contacts-form">
          <h2>Scrivici</h2>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Nome e cognome
              <input
                name="name"
                value={form.name}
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
              Oggetto
              <input
                name="subject"
                value={form.subject}
                onChange={update}
                required
              />
            </label>

            <label>
              Messaggio
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={update}
                required
              />
            </label>

            <button
              type="submit"
              className="btn"
              disabled={status.state === "sending"}
            >
              {status.state === "sending"
                ? "Invio in corso..."
                : "Invia messaggio"}
            </button>

            <div role="status" aria-live="polite">
              {status.state === "success" && (
                <p className="success">{status.message}</p>
              )}

              {status.state === "error" && (
                <p className="error">{status.message}</p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Closing slogan */}
      <div className="contacts-slogan">
        La libertà si coltiva, la felicità si gusta.
      </div>
    </section>
  );
}


