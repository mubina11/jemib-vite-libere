import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

/**
 * Runs a Supabase query on mount.
 * `buildQuery` receives the client and must return a query, e.g.
 *   useSupabaseQuery((db) => db.from("wines").select("*"))
 */
export function useSupabaseQuery(buildQuery) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;

    buildQuery(supabase).then(({ data, error }) => {
      if (cancelled) return;
      if (error) setError(error.message);
      else setData(data ?? []);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, error };
}
