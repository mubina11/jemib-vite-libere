import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useSupabaseQuery } from "../hooks/useSupabaseQuery";
import { isSupabaseConfigured } from "../lib/supabase";

// Database stores 'R' and 'W'; these are the labels shown on the page.
const TYPE_LABELS = { R: "Red", W: "White" };
const FILTERS = [
  { value: "all", label: "All wines" },
  { value: "R", label: "Red" },
  { value: "W", label: "White" },
];

export default function Catalogue() {
  const [type, setType] = useState("all");
  const { addToCart } = useOutletContext();
  const { data: wines, loading, error } = useSupabaseQuery((db) =>
    db.from("wines").select("*").order("wine_name")
  );

  const visible = useMemo(
    () => (type === "all" ? wines : wines.filter((w) => w.type === type)),
    [wines, type]
  );

  return (
    <section className="page">
      <h1>Catalogue</h1>

      <div className="filters" role="group" aria-label="Filter by type">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={f.value === type ? "chip active" : "chip"}
            onClick={() => setType(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {!isSupabaseConfigured && <p className="muted">Connect Supabase to load wines.</p>}
      {loading && <p className="muted">Loading wines…</p>}
      {error && <p className="error">Could not load wines: {error}</p>}
      {isSupabaseConfigured && !loading && !error && visible.length === 0 && (
        <p className="muted">No wines found.</p>
      )}

      <div className="grid">
        {visible.map((w) => (
          <article key={w.wine_id} className="card">
            {w.image_url && <img src={w.image_url} alt={w.wine_name} loading="lazy" />}
            <h2>{w.wine_name}</h2>
            <p className="meta">
              {[TYPE_LABELS[w.type] ?? w.type, w.grape, w.region].filter(Boolean).join(", ")}
            </p>
            <p className="price">€12.50</p>
            {!w.in_stock && <p className="muted">Out of stock</p>}
            <button className="btn add-to-cart" disabled={!w.in_stock} onClick={() => addToCart(w)}>
              {w.in_stock ? "Add to cart" : "Unavailable"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
