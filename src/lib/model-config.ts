// Centralized model URL configuration used across the app
export const MODEL_CONFIG = {
  primary: "/models", // local models in public/models - prioritize local
  fallbacks: [
    "https://justadudewhohacks.github.io/face-api.js/models",
    "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights",
  ],
};
