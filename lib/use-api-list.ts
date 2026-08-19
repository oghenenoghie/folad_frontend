"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Paginated } from "@/types";

export function useApiList<T>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    // Loading/error start from their initial state (true/null) on mount;
    // resetting them synchronously here would trip react-hooks/set-state-in-effect.
    api
      .get<Paginated<T>>(path)
      .then((res) => {
        if (cancelled) return;
        setData(res.data);
        setTotal(res.meta.total);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, total, loading, error };
}
