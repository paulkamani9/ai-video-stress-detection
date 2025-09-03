"use client";

import { useEffect, useState } from "react";
import { loadFaceApiModels } from "@/lib/face-api-utils";

export function useFaceApiModels() {
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const load = async () => {
    if (loading || loaded) return;

    setLoading(true);
    setError(null);

    try {
      console.log(`🔄 Loading face-api models (attempt ${retryCount + 1})`);

      // Add a small delay to let the page fully load
      await new Promise((resolve) => setTimeout(resolve, 100));

      const res = await loadFaceApiModels();

      if (res.ok) {
        setLoaded(true);
        setRetryCount(0);
        console.log("✅ Models loaded successfully!");
      } else {
        throw new Error(res.error || "Unknown error loading models");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error loading models";
      console.error("❌ Model loading failed:", errorMessage);
      setError(errorMessage);

      // Auto-retry up to 3 times with exponential backoff
      if (retryCount < 2) {
        const delay = Math.pow(2, retryCount) * 2000; // 2s, 4s
        console.log(`⏳ Will retry in ${delay}ms...`);
        setTimeout(() => {
          setRetryCount((prev) => prev + 1);
          setLoading(false);
        }, delay);
        return;
      } else {
        console.log("❌ Max retries reached, giving up");
      }
    }

    setLoading(false);
  };

  useEffect(() => {
    let mounted = true;

    if (!loaded && !loading && mounted) {
      load();
    }

    return () => {
      mounted = false;
    };
  }, [loaded, loading, retryCount]);

  const reload = async () => {
    setLoaded(false);
    setRetryCount(0);
    setError(null);
    await load();
  };

  return {
    loading,
    loaded,
    error,
    reload,
    retryCount,
  };
}
