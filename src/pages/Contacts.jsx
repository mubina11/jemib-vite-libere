import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const empty = { name: "", email: "", message: "" };

export default function Contacts() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setStatus({ state: "error", message: "Supabase is not connected." });
      return;
    }
    setStatus({ state: "sending", message: "" });
    const { error } = await supabase.from("contact_messages").insert(form);
    if (error) {
      setStatus({ state: "error", message: `Could not send your message: ${error.message}` });
    } else {
      setStatus({ state: "success", message: "Message sent. We will reply by email." });
      setForm(empty);
    }
  }

  return (
    <section className="page">
      <h1>Contacts</h1>
      <p className="lead">
        Address, opening hours and phone number go here.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={update} required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" value={form.message} onChange={update} required />
        </label>
        <button className="btn" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
        {status.state === "success" && <p className="success">{status.message}</p>}
        {status.state === "error" && <p className="error">{status.message}</p>}
      </form>
    </section>
  );
}
