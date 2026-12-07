import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import {
  UsersIcon,
  SproutIcon,
  CapIcon,
  HandshakeIcon,
} from "../components/Icons.jsx";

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

const emptyForm = {
  full_name: "",
  email: "",
  cv: null,
};

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({
    state: "idle",
    message: "",
  });

  // Open application modal
  function openApplication() {
    setForm(emptyForm);
    setStatus({ state: "idle", message: "" });
    setModalOpen(true);
  }

  // Close application modal
  function closeApplication() {
    if (status.state !== "sending") {
      setModalOpen(false);
    }
  }

  // Prevent background scrolling and handle Escape
  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape" && status.state !== "sending") {
        setModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [modalOpen, status.state]);

  // Update text fields
  function updateForm(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Validate selected CV
  function handleFileChange(event) {
    const file = event.target.files?.[0];

    setForm((previous) => ({
      ...previous,
      cv: null,
    }));

    setStatus({ state: "idle", message: "" });

    if (!file) return;

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setStatus({
        state: "error",
        message: "Il curriculum deve essere in formato PDF.",
      });

      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setStatus({
        state: "error",
        message: "Il curriculum non può superare i 5 MB.",
      });

      event.target.value = "";
      return;
    }

    setForm((previous) => ({
      ...previous,
      cv: file,
    }));
  }

  // Submit application
  async function handleSubmit(event) {
    event.preventDefault();

    if (status.state === "sending") return;

    if (!form.cv) {
      setStatus({
        state: "error",
        message: "Carica il tuo curriculum prima di continuare.",
      });
      return;
    }

    if (!form.full_name.trim() || !form.email.trim()) {
      setStatus({
        state: "error",
        message: "Compila tutti i campi obbligatori.",
      });
      return;
    }

    setStatus({
      state: "sending",
      message: "",
    });

    try {
      // Generate a unique filename
      const filePath = `${crypto.randomUUID()}.pdf`;

      // Upload CV to private Storage
      const { error: uploadError } = await supabase.storage
        .from("CV")
        .upload(filePath, form.cv, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Save application in the database
      const { error: applicationError } = await supabase
        .from("job_applications")
        .insert({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          cv_path: filePath,
        });

      if (applicationError) throw applicationError;

      setStatus({
        state: "success",
        message: "La tua candidatura è stata ricevuta correttamente.",
      });

      setForm(emptyForm);
    } catch (error) {
      console.error("Application submission error:", error);

      setStatus({
        state: "error",
        message:
          "Non è stato possibile completare l'invio. Riprova tra poco.",
      });
    }
  }

  return (
    <div className="about-page">
      <div className="page">

        {/* Page introduction */}
        <img
          className="catalogue-intro-image"
          src={TEAM_IMAGE}
          alt="Il gruppo di Vite Libere nel vigneto al tramonto"
        />

        <h1>Chi siamo</h1>

        <p className="about-intro">
          Le persone che fanno vivere ogni giorno Vite Libere:
          competenze diverse, un obiettivo comune.
        </p>

        {/* Team network */}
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
              Vite Libere è un progetto promosso dalla cooperativa
              VinFree, che unisce l'esperienza di professionisti del
              settore agricolo, tutor formativi, lavoratori in percorso
              di reinserimento e partner del territorio. Insieme diamo
              valore ai terreni confiscati, trasformandoli in
              opportunità concrete.
            </p>
          </div>
        </section>

        {/* People */}
        <section className="block">
          <h2 className="section-title">
            Le persone del progetto
          </h2>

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

        {/* Territory */}
        <section className="team-together">
          <HandshakeIcon size={72} strokeWidth={1.2} />

          <div className="team-together-text">
            <h2 className="serif">
              Insieme per il territorio
            </h2>

            <p>
              Collaboriamo con scuole, associazioni, enti e realtà
              locali che condividono i nostri valori di legalità,
              inclusione e sviluppo sostenibile.
            </p>
          </div>
        </section>

        {/* Photo gallery */}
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

        {/* Careers section */}
        <section className="about-careers">
          <UsersIcon size={48} strokeWidth={1.4} />

          <h2>Lavora con noi</h2>

          <p>
            Condividi i nostri valori e vuoi contribuire al progetto
            Vite Libere? Siamo sempre interessati a conoscere persone
            motivate, pronte a crescere insieme a noi.
          </p>

          <p>
            Inviaci la tua candidatura spontanea ed entra a far
            parte di un progetto che coltiva nuove opportunità.
          </p>

          <button
            type="button"
            className="btn"
            onClick={openApplication}
          >
            Invia la tua candidatura →
          </button>
        </section>
      </div>

      {/* Application modal */}
      {modalOpen && (
        <div
          className="adopt-modal-overlay"
          onClick={closeApplication}
        >
          <div
            className="adopt-modal careers-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="careers-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="adopt-modal-header">
              <h2 id="careers-modal-title">
                Lavora con noi
              </h2>

              <p>Entra a far parte del team Vite Libere</p>

              <button
                type="button"
                className="adopt-modal-close"
                aria-label="Chiudi"
                disabled={status.state === "sending"}
                onClick={closeApplication}
              >
                ×
              </button>
            </div>

            <div className="adopt-modal-body">
              {status.state === "success" ? (
                <div
                  className="experience-confirmation"
                  role="status"
                >
                  <h2>Candidatura inviata!</h2>

                  <p>
                    Grazie per il tuo interesse nel progetto
                    Vite Libere. La tua candidatura è stata
                    ricevuta correttamente.
                  </p>

                  <button
                    type="button"
                    className="btn"
                    onClick={closeApplication}
                  >
                    Chiudi
                  </button>
                </div>
              ) : (
                <>
                  <p className="adopt-modal-intro">
                    Inviaci la tua candidatura spontanea.
                    Compila i campi sottostanti e allega
                    il tuo curriculum vitae.
                  </p>

                  <form
                    className="form"
                    onSubmit={handleSubmit}
                  >
                    <label>
                      Nome e cognome
                      <input
                        type="text"
                        name="full_name"
                        value={form.full_name}
                        onChange={updateForm}
                        placeholder="Nome e cognome"
                        autoComplete="name"
                        disabled={status.state === "sending"}
                        required
                      />
                    </label>

                    <label>
                      Email
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateForm}
                        placeholder="nome@esempio.it"
                        autoComplete="email"
                        disabled={status.state === "sending"}
                        required
                      />
                    </label>

                    <div className="cv-upload">
                      <label htmlFor="cv-file">
                        Curriculum vitae
                      </label>

                      <label
                        className="cv-upload-area"
                        htmlFor="cv-file"
                      >
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 16V4" />
                          <path d="m7 9 5-5 5 5" />
                          <path d="M4 16v4h16v-4" />
                        </svg>

                        <strong>
                          {form.cv
                            ? form.cv.name
                            : "Carica il tuo curriculum"}
                        </strong>

                        <span>
                          Formato PDF · Max 5 MB
                        </span>

                        <input
                          id="cv-file"
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={handleFileChange}
                          disabled={status.state === "sending"}
                          required
                        />
                      </label>
                    </div>

                    {status.state === "error" && (
                      <p className="careers-error" role="alert">
                        {status.message}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn"
                      disabled={status.state === "sending"}
                    >
                      {status.state === "sending"
                        ? "Invio in corso..."
                        : "Invia candidatura"}
                    </button>
                  </form>

                  <p className="adopt-modal-note">
                    Modulo dimostrativo. Utilizzare esclusivamente
                    dati e curriculum di prova.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}