// Centralized model URL configuration used across the app
export const MODEL_CONFIG = {
  primary: "https://justadudewhohacks.github.io/face-api.js/models",
  fallbacks: [
    "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights",
    "/models", // local models in public/models
  ],
};
