import { useState } from "react";

const MONTHS = [
  "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
  "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre",
];

const pad = (n) => String(n).padStart(2, "0");
const daysIn = (year, month) => (year && month ? new Date(Number(year), Number(month), 0).getDate() : 31);

/**
 * Date of birth as three dropdowns (day / month / year), always in Italian.
 * `value` and `onChange` use "YYYY-MM-DD", or "" while the date is incomplete or not valid.
 */
export default function BirthdateSelect({ value, onChange }) {
  const [y = "", m = "", d = ""] = value ? value.split("-").map((p) => String(Number(p))) : [];
  const [parts, setParts] = useState({ year: y, month: m, day: d });

  const now = new Date();
  const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const years = Array.from({ length: 111 }, (_, i) => now.getFullYear() - i);
  const days = Array.from({ length: daysIn(parts.year, parts.month) }, (_, i) => i + 1);

  const isoOf = (p) =>
    p.year && p.month && p.day ? `${p.year}-${pad(p.month)}-${pad(p.day)}` : "";
  const isFuture = isoOf(parts) > todayIso;

  function update(field, val) {
    const next = { ...parts, [field]: val };
    if (next.day && Number(next.day) > daysIn(next.year, next.month)) next.day = ""; // e.g. 31 → February
    setParts(next);
    const iso = isoOf(next);
    onChange(iso && iso <= todayIso ? iso : "");
  }

  return (
    <div className="birthdate" role="group" aria-labelledby="birthdate-label">
      <span id="birthdate-label">Data di nascita</span>
      <div className="birthdate-selects">
        <select aria-label="Giorno" value={parts.day} autoComplete="bday-day" required
          onChange={(e) => update("day", e.target.value)}>
          <option value="" disabled>Giorno</option>
          {days.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <select aria-label="Mese" value={parts.month} autoComplete="bday-month" required
          onChange={(e) => update("month", e.target.value)}>
          <option value="" disabled>Mese</option>
          {MONTHS.map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
        </select>
        <select aria-label="Anno" value={parts.year} autoComplete="bday-year" required
          onChange={(e) => update("year", e.target.value)}>
          <option value="" disabled>Anno</option>
          {years.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      {isFuture && <span className="error birthdate-error">Data non valida</span>}
    </div>
  );
}
