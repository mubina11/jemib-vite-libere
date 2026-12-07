import { useState } from "react";
import { useSupabaseQuery } from "../hooks/useSupabaseQuery";

const initialForm = {
  type: "",
  wine: "",
  budget: "",
  occasion: "",
  availability: "",
  organic: "",
};

function Question({ title, name, value, options, onChange }) {
  return (
    <fieldset className="recommendation-question">
      <legend>{title}</legend>

      <div className="recommendation-options">
        {options.map((option) => (
          <label
            key={option.value}
            className={`recommendation-option ${
              value === option.value ? "selected" : ""
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              required
            />

            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function WineRecommendation({ addToCart }) {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);

  // Retrieve active BI recommendations
  const { data: recommendations, loading, error } =
    useSupabaseQuery((db) =>
      db
        .from("wine_recommendations")
        .select(`
          id,
          distance,
          reference:wines!reference_wine_id(
            wine_id, wine_name, grape, region, type
          ),
          recommended:wines!recommended_wine_id(*),
          alternative:wines!alternative_wine_id(*)
        `)
        .eq("active", true)
        .order("id")
    );

  const availableWines = (recommendations ?? []).filter(
    (item) =>
      item.reference?.type === form.type &&
      item.recommended?.is_catalogue_product &&
      item.alternative?.is_catalogue_product
  );

  function updateForm(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
      ...(field === "type" ? { wine: "" } : {}),
    }));

    setResult(null);
  }

  const formComplete = Object.values(form).every(
    (value) => value !== ""
  );

  function findRecommendation(event) {
    event.preventDefault();

    if (!formComplete) return;

    const association =
      form.wine === "none"
        ? availableWines[0]
        : availableWines.find(
            (item) => String(item.id) === form.wine
          );

    if (!association) return;

    const reasons = [];

    // Commercial requirements
    if (form.budget === "low") {
      reasons.push(
        "Rispetta il tuo budget di 10 € per bottiglia."
      );
    }

    if (form.availability === "now") {
      reasons.push(
        "È già disponibile per l'acquisto."
      );
    }

    if (form.organic === "yes") {
      reasons.push(
        "È un vino biologico."
      );
    }

    const hasConstraints = reasons.length > 0;

    // Select the most suitable product line
    const preferInsieme =
      hasConstraints ||
      (form.budget === "any" &&
        form.occasion === "daily");

    const product = preferInsieme
      ? association.alternative
      : association.recommended;

    const otherProduct = preferInsieme
      ? association.recommended
      : association.alternative;

    if (!hasConstraints) {
      if (preferInsieme) {
        reasons.push(
          "È pensato per accompagnare i momenti di convivialità quotidiana."
        );
      } else {
        if (form.budget === "high") {
          reasons.push(
            "Rientra nella fascia di prezzo che hai indicato."
          );
        }

        if (form.occasion === "special") {
          reasons.push(
            "Valorizza un'occasione speciale attraverso l'identità del territorio siciliano."
          );
        }

        if (form.occasion === "gift") {
          reasons.push(
            "È una proposta della linea Tenuta, pensata per valorizzare il territorio e il progetto."
          );
        }
      }
    }

    setResult({
      product,
      otherProduct,
      association,
      reasons,
      hasReference: form.wine !== "none",
      preferInsieme,
    });
  }

  function formatPrice(price) {
    return Number(price).toLocaleString("it-IT", {
      style: "currency",
      currency: "EUR",
    });
  }

  function isAvailable(wine) {
    return (
      wine?.is_catalogue_product &&
      wine?.in_stock &&
      wine?.line === "Insieme"
    );
  }

  function renderProduct(wine, label) {
    return (
      <div className="recommendation-product">
        {wine.image_url && (
          <img
            src={wine.image_url}
            alt={wine.wine_name}
          />
        )}

        <div className="recommendation-product-text">
          <span className="recommendation-label">
            {label}
          </span>

          <h3>
            {wine.wine_name}

            {wine.line === "Insieme" && (
              <span
                className="organic-dot"
                title="Vino biologico"
                role="img"
                aria-label="Vino biologico"
              />
            )}
          </h3>

          <p className="recommendation-line">
            Linea {wine.line}
            {wine.label && ` · ${wine.label}`}
          </p>

          {wine.description && (
            <p>{wine.description}</p>
          )}

          {wine.price != null && (
            <p className="price">
              {formatPrice(wine.price)}
            </p>
          )}

          {isAvailable(wine) && (
            <button
              type="button"
              className="btn"
              onClick={() => addToCart(wine)}
            >
              Aggiungi al carrello
            </button>
          )}

          {wine.line === "Insieme" && !wine.in_stock && (
            <p>Temporaneamente non disponibile.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <section className="wine-recommendation">

      {/* Introduction */}
      <div className="recommendation-intro">
        <h2>Trova il vino adatto a te</h2>

        <p>
          Ogni palato ha la sua storia. Raccontaci i tuoi
          gusti e le tue preferenze per scoprire quale
          vino di Vite Libere fa per te.
        </p>
      </div>

      {loading && <p>Caricamento dei vini…</p>}

      {error && (
        <p className="error">
          Il servizio di raccomandazione non è al momento
          disponibile. Riprova più tardi.
        </p>
      )}

      {!loading && !error && (
        <form
          className="recommendation-form"
          onSubmit={findRecommendation}
        >

          {/* Question 1 */}
          <Question
            title="1. Quale tipologia di vino preferisci?"
            name="wine-type"
            value={form.type}
            onChange={(value) => updateForm("type", value)}
            options={[
              { value: "W", label: "Bianco" },
              { value: "R", label: "Rosso" },
            ]}
          />

          {/* Question 2 */}
          <div className="recommendation-field">
            <label htmlFor="reference-wine">
              2. Quale di questi vini preferisci?
            </label>

            <select
              id="reference-wine"
              value={form.wine}
              onChange={(event) =>
                updateForm("wine", event.target.value)
              }
              disabled={!form.type}
              required
            >
              <option value="">
                {form.type
                  ? "Seleziona un vino"
                  : "Seleziona prima una tipologia"}
              </option>

              {availableWines.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.reference.wine_name}
                </option>
              ))}

              <option value="none">
                Non conosco questi vini
              </option>
            </select>
          </div>

          {/* Question 3 */}
          <Question
            title="3. Qual è il tuo budget per una bottiglia?"
            name="wine-budget"
            value={form.budget}
            onChange={(value) => updateForm("budget", value)}
            options={[
              { value: "low", label: "Fino a 10 €" },
              { value: "high", label: "Oltre 10 €, fino a 15 €" },
              { value: "any", label: "Non ho preferenze" },
            ]}
          />

          {/* Question 4 */}
          <Question
            title="4. Per quale occasione cerchi un vino?"
            name="wine-occasion"
            value={form.occasion}
            onChange={(value) => updateForm("occasion", value)}
            options={[
              {
                value: "daily",
                label: "Un momento di convivialità quotidiana",
              },
              {
                value: "special",
                label: "Un'occasione speciale",
              },
              {
                value: "gift",
                label: "Un regalo",
              },
            ]}
          />

          {/* Question 5 */}
          <Question
            title="5. Quando vorresti acquistarlo?"
            name="wine-availability"
            value={form.availability}
            onChange={(value) =>
              updateForm("availability", value)
            }
            options={[
              {
                value: "now",
                label: "Vorrei acquistarlo subito",
              },
              {
                value: "any",
                label: "Sono disposto ad aspettare il 2028",
              },
            ]}
          />

          {/* Question 6 */}
          <Question
            title="6. Per te è importante che sia biologico?"
            name="wine-organic"
            value={form.organic}
            onChange={(value) => updateForm("organic", value)}
            options={[
              {
                value: "yes",
                label: "Sì, cerco un vino biologico",
              },
              {
                value: "any",
                label: "Non è determinante",
              },
            ]}
          />

          <button
            type="submit"
            className="btn"
            disabled={!formComplete || !availableWines.length}
          >
            Scopri il tuo vino →
          </button>

        </form>
      )}

      {/* Recommendation result */}
      {result && (
        <div
          className="recommendation-result"
          aria-live="polite"
        >
          <h2>Abbiamo trovato il vino adatto a te!</h2>

          {renderProduct(
            result.product,
            "Il nostro consiglio per te"
          )}

          {/* Recommendation explanation */}
          <div className="recommendation-reasons">
            <h3>Perché te lo consigliamo?</h3>

            <ul>
              {result.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>

          {/* BI analysis */}
          {result.hasReference && (
            <div className="recommendation-bi">
              <h3>Un'affinità che nasce dai dati</h3>

              <p>
                La nostra analisi comparativa ha individuato
                caratteristiche chimiche simili tra il vino
                che hai selezionato,{" "}
                <strong>
                  {result.association.reference.wine_name}
                </strong>
                , e il nostro{" "}
                <strong>
                  {result.association.recommended.wine_name}
                </strong>.
              </p>

              {result.preferInsieme && (
                <p>
                  Considerando le tue preferenze di acquisto,
                  ti consigliamo invece la linea Insieme,
                  che valorizza lo stesso vitigno.
                </p>
              )}
            </div>
          )}

          {/* Tenuta availability */}
          {result.product.line === "Tenuta" && (
            <>
              <div className="recommendation-unavailable">
                <h3>Dovrai aspettare ancora un po'!</h3>

                <p>
                  Purtroppo questo vino sarà disponibile
                  per l'acquisto soltanto a partire dai
                  primi mesi del 2028.
                </p>

                {isAvailable(result.otherProduct) && (
                  <p>
                    Nell'attesa, scopri la nostra alternativa
                    della linea Insieme.
                  </p>
                )}
              </div>

              {isAvailable(result.otherProduct) && (
                <div className="recommendation-alternative">
                  {renderProduct(
                    result.otherProduct,
                    "Un'alternativa già disponibile"
                  )}
                </div>
              )}
            </>
          )}

          <button
            type="button"
            className="recommendation-reset"
            onClick={() => {
              setForm(initialForm);
              setResult(null);
            }}
          >
            Ricomincia il questionario
          </button>
        </div>
      )}

      <p className="recommendation-note">
        Il sistema integra un'analisi comparativa di
        11 caratteristiche chimiche dei vini con le
        preferenze di acquisto del consumatore.
        La similarità chimica non garantisce una
        corrispondenza sensoriale. Le raccomandazioni
        della linea Insieme si basano sul vitigno e
        sulle preferenze commerciali.
      </p>

    </section>
  );
}