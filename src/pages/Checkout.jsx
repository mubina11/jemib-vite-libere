import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import BirthdateSelect from "../components/BirthdateSelect.jsx";

const emptyDetails = {
  first_name: "",
  last_name: "",
  birthdate: "",
  email: "",
  phone: "",
  city: "",
  address_line: "",
  zip_code: "",
};

// Card fields live in their own state and are NEVER included in the database insert.
const emptyCard = { holder: "", number: "", expiry: "", cvc: "" };

const formatCardNumber = (v) =>
  v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();

const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export default function Checkout() {
  // `cart` and `clearCart` are provided by Layout through <Outlet context={...} />
  const { cart, clearCart } = useOutletContext();
  const [details, setDetails] = useState(emptyDetails);
  const [card, setCard] = useState(emptyCard);
  const [status, setStatus] = useState({ state: "idle", message: "", orderId: null });

  const today = new Date().toISOString().slice(0, 10);

  const updateDetails = (e) => setDetails((d) => ({ ...d, [e.target.name]: e.target.value }));
  const updateCard = (e) => {
    const { name, value } = e.target;
    const next =
      name === "number" ? formatCardNumber(value)
      : name === "expiry" ? formatExpiry(value)
      : name === "cvc" ? value.replace(/\D/g, "").slice(0, 4)
      : value;
    setCard((c) => ({ ...c, [name]: next }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!details.birthdate) {
        setStatus({ state: "error", message: "Please enter a valid date of birth.", orderId: null });
        return;
    }
    if (!isSupabaseConfigured) {
      setStatus({ state: "error", message: "Supabase is not connected.", orderId: null });
      return;
    }

    setStatus({ state: "sending", message: "", orderId: null });

    // The id is generated here so we can show a reference without needing read access to the table.
    const orderId = crypto.randomUUID();
    const customer = Object.fromEntries(
      Object.entries(details).map(([key, value]) => [key, value.trim()])
    );

    const { error } = await supabase.from("orders").insert({
      id: orderId,
      ...customer,
      items: cart.map(({ wine_id, wine_name, price, quantity }) => ({
        wine_id,
        wine_name,
        price: Number(price || 0),
        quantity,
        line_total: Number(price || 0) * quantity,
      })),
    });

    if (error) {
      setStatus({ state: "error", message: `Could not place your order: ${error.message}`, orderId: null });
      return;
    }

    setDetails(emptyDetails);
    setCard(emptyCard);
    clearCart();
    setStatus({ state: "success", message: "", orderId });
  }

  if (status.state === "success") {
    return (
      <section className="page checkout">
        <h1>Grazie per il tuo ordine</h1>
        <p className="lead">
          Abiamo ricevuto il vostro ordine. Rifeimento: <strong>{status.orderId.slice(0, 8).toUpperCase()}</strong>
        </p>
        <Link className="btn" to="/catalogue">
          Torna al catalogo
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="page checkout">
        <h1>Checkout</h1>
        <p className="muted">Il tuo carello è vuoto</p>
        <Link className="btn" to="/catalogue">
          Esplora i nostri vini
        </Link>
      </section>
    );
  }

  const bottles = cart.reduce((sum, item) => sum + item.quantity, 0);
  const orderTotal = cart.reduce(
    (sum, item) => sum + (Number(item.price || 0) * item.quantity),
    0
  );
  const formatPrice = (value) => Number(value).toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  });

  return (
    <section className="page checkout">
      <h1>Checkout</h1>

      <div className="checkout-summary">
        <h2>Il tuo ordine ({bottles})</h2>
        <ul>
          {cart.map((item) => {
            const unitPrice = Number(item.price || 0);
            return (
              <li key={item.wine_id}>
                <div className="checkout-item-info">
                  <strong>{item.wine_name}</strong>
                  <span>{formatPrice(unitPrice)} × {item.quantity}</span>
                </div>
                <strong>{formatPrice(unitPrice * item.quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <div className="checkout-total">
          <span>Totale</span>
          <strong>{formatPrice(orderTotal)}</strong>
        </div>
      </div>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Consegna</legend>
          <div className="form-row">
            <label>
              Nome
              <input name="first_name" value={details.first_name} onChange={updateDetails}
                autoComplete="given-name" required />
            </label>
            <label>
              Cognome
              <input name="last_name" value={details.last_name} onChange={updateDetails}
                autoComplete="family-name" required />
            </label>
          </div>
          <div className="form-row">
            <BirthdateSelect
                value={details.birthdate}
                onChange={(v) => setDetails((d) => ({ ...d, birthdate: v }))}
            />
            <label>
              Telefono
              <input type="tel" name="phone" value={details.phone} onChange={updateDetails}
                pattern="[+0-9 ]{6,20}" title="Digits, spaces and an optional leading +"
                autoComplete="tel" required />
            </label>
          </div>
          <label>
            Email
            <input type="email" name="email" value={details.email} onChange={updateDetails}
              autoComplete="email" required />
          </label>
          <label>
            Indirizzo
            <input name="address_line" value={details.address_line} onChange={updateDetails}
              autoComplete="address-line1" required />
          </label>
          <div className="form-row">
            <label>
              Citta
              <input name="city" value={details.city} onChange={updateDetails}
                autoComplete="address-level2" required />
            </label>
            <label>
              CAP
              {/* 5 digits = Italian CAP */}
              <input name="zip_code" value={details.zip_code} onChange={updateDetails}
                inputMode="numeric" pattern="[0-9]{5}" title="5 digits"
                autoComplete="postal-code" required />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Pagamento</legend>
          <p className="checkout-note">
            Il pagamento non e ancora attivo. I dati della carta non vengono salvati e non to verra effettuato alcun addebito.
          </p>
          <label>
            Nomme sulla carta
            <input name="holder" value={card.holder} onChange={updateCard}
              autoComplete="cc-name" required />
          </label>
          <label>
            Numero carta
            <input name="number" value={card.number} onChange={updateCard}
              inputMode="numeric" pattern="[0-9 ]{13,23}" title="13 to 19 digits"
              autoComplete="cc-number" placeholder="1234 5678 9012 3456" required />
          </label>
          <div className="form-row">
            <label>
              Data di scadenza (MM/AA)
              <input name="expiry" value={card.expiry} onChange={updateCard}
                inputMode="numeric" pattern="(0[1-9]|1[0-2])\/[0-9]{2}" title="MM/YY"
                autoComplete="cc-exp" placeholder="MM/YY" required />
            </label>
            <label>
              CVC
              <input name="cvc" value={card.cvc} onChange={updateCard}
                inputMode="numeric" pattern="[0-9]{3,4}" title="3 or 4 digits"
                autoComplete="cc-csc" required />
            </label>
          </div>
        </fieldset>

        <button className="btn" disabled={status.state === "sending"}>
          {status.state === "sending" ? "In corso..." : "Paga ora"}
        </button>
        {status.state === "error" && <p className="error">{status.message}</p>}
      </form>
    </section>
  );
}
