import { useMemo, useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { useSupabaseQuery } from "../hooks/useSupabaseQuery";
import { isSupabaseConfigured } from "../lib/supabase";
import WineRecommendation from "../components/WineRecommendation.jsx";

// Database stores 'R' and 'W'; these are the labels shown on the page.
const TYPE_LABELS = { R: "Rosso", W: "Bianco" };

// Main filter categories
const FILTERS = [
  { value: "all", label: "Tutti i vini" },
  { value: "type", label: "Tipologia" },
  { value: "line", label: "Linea" },
];

// Secondary filters
const SUBFILTERS = {
  type: [
    { value: "R", label: "Rosso" },
    { value: "W", label: "Bianco" },
  ],
  line: [
    { value: "Tenuta", label: "Tenuta" },
    { value: "Insieme", label: "Insieme" },
  ],
};

export default function Catalogue() {
  const [category, setCategory] = useState("all");
  const [selection, setSelection] = useState("");

  const [tenutaModalOpen, setTenutaModalOpen] = useState(false);

useEffect(() => {
  if (!tenutaModalOpen) return;

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const handleEscape = (event) => {
    if (event.key === "Escape") {
      setTenutaModalOpen(false);
    }
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", handleEscape);
  };
}, [tenutaModalOpen]);

  const { addToCart, cart, changeQuantity } = useOutletContext();

  const { data: wines, loading, error } = useSupabaseQuery((db) =>
  db.from("wines")
    .select("*")
    .eq("is_catalogue_product", true)
    .order("wine_id")
  );

  // Reset secondary selection when changing category
  const changeCategory = (value) => {
    setCategory(value);
    setSelection("");
  };

  // Filter wines by selected category and option
  const visible = useMemo(() => {
    if (category === "all" || !selection) return wines;

    if (category === "type") {
      return wines.filter((w) => w.type === selection);
    }

    if (category === "line") {
      return wines.filter((w) => w.line === selection);
    }

    return wines;
  }, [wines, category, selection]);

  return (
    <section className="page catalogue-page">

      <img
        className="catalogue-intro-image"
        src="/images/catalogue.png"
        alt="Vini Vite Libere tra i vigneti siciliani"
      />
      
      {/* Catalogue introduction */}
    <div className="catalogue-intro">
      <div className="catalogue-intro-text">
        <h1>I nostri vini</h1>

        <h2>Due linee, un'unica identità.</h2>

        <p>
          Dalla tradizione vitivinicola siciliana nascono due linee
          accomunate dagli stessi valori: qualità, legalità e inclusione.
        </p>

        <p>
          <strong>Tenuta</strong> — L'espressione del territorio siciliano
          attraverso vini Sicilia DOC, che valorizzano l'identità
          dei vitigni Grillo e Nero d'Avola.
        </p>

        <p>
          <strong>Insieme</strong> — Vini Terre Siciliane IGT pensati
          per accompagnare i momenti di convivialità quotidiana,
          rendendo la qualità e il valore del progetto accessibili a tutti.
        </p>

        <p className="catalogue-slogan">
          La libertà si coltiva, la felicità si gusta.
        </p>
      </div>

    </div>
    
      <WineRecommendation addToCart={addToCart} />
      {/* Main filters */}
      <div className="filters" role="group" aria-label="Categorie dei vini">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={f.value === category ? "chip active" : "chip"}
            onClick={() => changeCategory(f.value)}
            aria-pressed={f.value === category}
            aria-expanded={
              f.value !== "all" ? f.value === category : undefined
            }
          >
            {f.label}

          </button>
        ))}
      </div>

      {/* Expandable secondary filters */}
      <div className={`subfilters-wrapper ${category !== "all" ? "open" : ""}`}>
        <div className="subfilters-content">
          {category !== "all" && (
            <div className="subfilters" role="group" aria-label="Filtri secondari">
              {SUBFILTERS[category].map((f) => (
                <button
                  key={f.value}
                  className={selection === f.value ? "chip active" : "chip"}
                  onClick={() =>
                    setSelection(selection === f.value ? "" : f.value)
                  }
                  aria-pressed={selection === f.value}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!isSupabaseConfigured && (
        <p className="muted">Collega Supabase per caricare i vini.</p>
      )}

      {loading && <p className="muted">Caricamento dei vini…</p>}

      {error && <p className="error">Impossibile caricare i vini: {error}</p>}

      {isSupabaseConfigured && !loading && !error && visible.length === 0 && (
        <p className="muted">Nessun vino trovato.</p>
      )}

      <div className="organic-legend">
        <span className="organic-dot" aria-hidden="true" />
        <span>Vino biologico</span>
      </div>

      {/* Wine catalogue */}
      <div className="grid">
        {visible.map((w) => {
          const quantity = cart.find((item) => item.wine_id === w.wine_id)?.quantity || 0;
          return (
            <article key={w.wine_id} className="card">
              {w.image_url && (
                <img src={w.image_url} alt={w.wine_name} loading="lazy" />
              )}
            <h2 className="wine-title">
                {w.wine_name}
                {w.line === "Insieme" && (
                  <span
                    className="organic-dot"
                    role="img"
                    aria-label="Vino biologico"
                    title="Vino biologico"
                  />
                )}
            </h2>
            <p className="wine-description">
              {w.description}
            </p>

            <div className="wine-tags">
              <span>Linea: {w.line}</span>
              <span>Etichetta: {w.label}</span>
              <span>Tipologia: {TYPE_LABELS[w.type]}</span>
            </div>

            <p className="price">
              {Number(w.price).toLocaleString("it-IT", {
                style: "currency",
                currency: "EUR",
              })}
            </p>

            {!w.in_stock && <p className="muted">Esaurito</p>}

            {quantity > 0 ? (
              <div className="catalogue-quantity" aria-label={`Quantità di ${w.wine_name} nel carrello`}>
                <button
                  type="button"
                  onClick={() => changeQuantity(w.wine_id, -1)}
                  aria-label={`Rimuovi una bottiglia di ${w.wine_name}`}
                >
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  disabled={!w.in_stock}
                  onClick={() => changeQuantity(w.wine_id, 1)}
                  aria-label={`Aggiungi una bottiglia di ${w.wine_name}`}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="btn add-to-cart"
                disabled={!w.in_stock}
                onClick={() => {
                  if (w.line === "Tenuta") {
                    setTenutaModalOpen(true);
                  } else {
                    addToCart(w);
                  }
                }}
              >
                {w.in_stock ? "Aggiungi al carrello" : "Non disponibile"}
              </button>
            )}
          </article>
          );
        })}
      </div>

      {/* Tenuta availability modal */}
      {tenutaModalOpen && (
        <div
          className="adopt-modal-overlay"
          onClick={() => setTenutaModalOpen(false)}
        >
          <div
            className="adopt-modal tenuta-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tenuta-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="adopt-modal-header">
              <h2 id="tenuta-modal-title">
                Disponibile dal 2028
              </h2>

              <button
                type="button"
                className="adopt-modal-close"
                aria-label="Chiudi"
                onClick={() => setTenutaModalOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="adopt-modal-body tenuta-modal-body">
              <svg
                width="48"
                height="48"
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
                <path d="M12 13v3l2 1" />
              </svg>

              <h2>Ogni buon vino richiede tempo.</h2>

              <p>
                I vini della linea Tenuta saranno disponibili
                per l'acquisto a partire dai primi mesi del 2028.
              </p>

              <p>
                Non vediamo l'ora di condividere con te
                i frutti del nostro lavoro!
              </p>

              <button
                type="button"
                className="btn"
                onClick={() => setTenutaModalOpen(false)}
              >
                Continua a esplorare
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
