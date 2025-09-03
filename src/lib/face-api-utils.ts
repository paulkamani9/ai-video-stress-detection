import * as faceapi from "face-api.js";
import { MODEL_CONFIG } from "@/lib/model-config";

/**
 * Loads required face-api models from a list of URLs. Tries primary then fallbacks.
 * Returns an object with success boolean and optional error message.
 */
export async function loadFaceApiModels(): Promise<{
  ok: boolean;
  error?: string;
}> {
  const urls = [MODEL_CONFIG.primary, ...MODEL_CONFIG.fallbacks];

  for (const baseUrl of urls) {
    try {
      // face-api expects the full path for each model file, but loadFromUri is
      // called with the base URL where manifests and weights live.
      console.log(`Trying to load face-api models from ${baseUrl}`);

      // Use canonical load calls
      await faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl);
      await faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl);
      await faceapi.nets.faceExpressionNet.loadFromUri(baseUrl);

      console.log(`Loaded face-api models from ${baseUrl}`);
      return { ok: true };
    } catch (err) {
      console.warn(`Failed to load models from ${baseUrl}:`, err);
      // try next
    }
  }

  return {
    ok: false,
    error: "Failed to load face-api models from all configured sources",
  };
}
