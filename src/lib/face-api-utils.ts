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
      console.log(`Trying to load face-api models from ${baseUrl}`);

      // Test if we can reach the manifest files first
      try {
        const testResponse = await fetch(
          `${baseUrl}/tiny_face_detector_model-weights_manifest.json`
        );
        if (!testResponse.ok) {
          throw new Error(`Cannot access manifest at ${baseUrl}`);
        }
        console.log(`Manifest accessible at ${baseUrl}`);
      } catch (manifestError) {
        console.warn(`Manifest test failed for ${baseUrl}:`, manifestError);
        continue;
      }

      // Use canonical load calls
      await faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl);
      console.log(`✓ Loaded TinyFaceDetector from ${baseUrl}`);

      await faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl);
      console.log(`✓ Loaded FaceLandmark68Net from ${baseUrl}`);

      await faceapi.nets.faceExpressionNet.loadFromUri(baseUrl);
      console.log(`✓ Loaded FaceExpressionNet from ${baseUrl}`);

      console.log(`✅ Successfully loaded all face-api models from ${baseUrl}`);
      return { ok: true };
    } catch (err) {
      console.warn(`❌ Failed to load models from ${baseUrl}:`, err);
      // try next
    }
  }

  return {
    ok: false,
    error:
      "Failed to load face-api models from all configured sources. Please check your network connection and model files.",
  };
}
