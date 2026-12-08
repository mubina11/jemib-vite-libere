import { useEffect, useState } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { isSupabaseConfigured } from "../lib/supabase";
import { CartIcon, GrapeIcon } from "./Icons.jsx";
import Footer from "./footer.jsx";

const CART_STORAGE_KEY = "vite-libere-cart";

const links = [
  { to: "/catalogue", label: "I nostri vini" },
  { to: "/adopt", label: "Adotta un filare" },
  { to: "/experiences", label: "Esperienze in vigna" },
  { to: "/about", label: "Chi siamo" },
  { to: "/contacts", label: "Contatti" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"); }
    catch { return []; }
  });
  const { pathname } = useLocation();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    if (!cartOpen) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [cartOpen]);

  const addToCart = (wine) => setCart((items) => {
    const existing = items.find((item) => item.wine_id === wine.wine_id);
    if (existing) return items.map((item) => item.wine_id === wine.wine_id
      ? { ...item, price: Number(wine.price), quantity: item.quantity + 1 } : item);
    return [...items, {
      wine_id: wine.wine_id,
      wine_name: wine.wine_name,
      price: Number(wine.price),
      quantity: 1,
    }];
  });
  const changeQuantity = (wineId, amount) => setCart((items) => items
    .map((item) => item.wine_id === wineId ? { ...item, quantity: item.quantity + amount } : item)
    .filter((item) => item.quantity > 0));
  const clearCart = () => setCart([]);

  // Close the mobile menu and reset scroll on navigation.
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Vite Libere, home">
            <img
                src="/images/logo.webp"
                alt="Logo Vite Libere"
                className="brand-logo"
            />
            <span className="brand-name">Vite Libere</span>
          </Link>
          <button
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="main-nav"
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span aria-hidden="true">
                {open ? "×" : "☰"}
              </span>
            </button>
          <nav id="main-nav" className={open ? "nav open" : "nav"}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button className="cart-toggle" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`}>
            <CartIcon size={22} />
              <span className="cart-label">Cart</span>
              <span className="cart-count" aria-live="polite">
                {cartCount}
              </span>
          </button>
        </div>
      </header>

      {cartOpen && (
        <div className="cart-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false);
        }}>
          <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-panel-header">
              <h2 id="cart-title">Carello</h2>
              <button className="cart-close" onClick={() => setCartOpen(false)} aria-label="Close cart">×</button>
            </div>
            {cart.length === 0 ? <p className="muted cart-empty">Il tuo carrello è vuoto</p> : <>
              <ul className="cart-items">
                {cart.map((item) => <li className="cart-item" key={item.wine_id}>
                  <div className="cart-item-info">
                    <strong>{item.wine_name}</strong>
                    <span>{Number(item.price || 0).toLocaleString("it-IT", { style: "currency", currency: "EUR" })} ciascuna</span>
                  </div>
                  <div className="cart-quantity" aria-label={`${item.wine_name} quantity`}>
                    <button onClick={() => changeQuantity(item.wine_id, -1)} aria-label={`Remove one ${item.wine_name}`}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.wine_id, 1)} aria-label={`Add one ${item.wine_name}`}>+</button>
                  </div>
                </li>)}
              </ul>
              <div className="cart-total">
                <span>Totale</span>
                <strong>{cart.reduce((sum, item) => sum + (Number(item.price || 0) * item.quantity), 0).toLocaleString("it-IT", { style: "currency", currency: "EUR" })}</strong>
              </div>
              <Link className="btn cart-checkout" to="/checkout" onClick={() => setCartOpen(false)}>
                Checkout
              </Link>
            </>}
          </aside>
        </div>
      )}

      {!isSupabaseConfigured && (
        <div className="notice">
          Supabase is not connected. Copy <code>.env.example</code> to <code>.env</code>, add your
          project URL and anon key, then restart the dev server.
        </div>
      )}

      <main>
        <Outlet context={{ addToCart, cart, changeQuantity, clearCart }} />
      </main>

      <Footer />
    </>
  );
}
