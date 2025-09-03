"use client";

import { useEffect, useState } from "react";
import { loadFaceApiModels } from "@/lib/face-api-utils";

export function useFaceApiModels() {
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      const res = await loadFaceApiModels();
      if (!mounted) return;
      setLoading(false);
      if (res.ok) setLoaded(true);
      else setError(res.error || "Unknown error loading models");
    };

    if (!loaded && !loading) load();

    return () => {
      mounted = false;
    };
  }, [loaded, loading]);

  return {
    loading,
    loaded,
    error,
    reload: async () => await loadFaceApiModels(),
  };
}
