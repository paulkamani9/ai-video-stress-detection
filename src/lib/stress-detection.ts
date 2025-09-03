import * as faceapi from "face-api.js";

// Define interfaces for our data types
interface StressMetrics {
  stressIndex: number; // 0-100 scale
  dominantEmotion: string;
  confidence: number;
  timestamp: number;
}

interface RollingMetrics {
  mean: number;
  std: number;
  min: number;
  max: number;
  volatility: number; // Rate of change
}

// Size of the rolling window in samples
const WINDOW_SIZE = 30; // Roughly 2-3 seconds at 10-15 fps

// Emotion weights for stress calculation
// Higher values indicate emotions that contribute more to stress
const EMOTION_WEIGHTS = {
  angry: 0.7,
  disgusted: 0.5,
  fearful: 0.8,
  happy: -0.5, // Negative weight as it reduces stress
  neutral: 0,
  sad: 0.6,
  surprised: 0.3,
};

/**
 * Calculate stress index from face expressions
 * @param expressions Face expressions from face-api.js
 * @returns Stress metrics including index (0-100) and dominant emotion
 */
export function calculateStressMetrics(
  expressions: faceapi.FaceExpressions | undefined
): StressMetrics {
  if (!expressions) {
    return {
      stressIndex: 0,
      dominantEmotion: "unknown",
      confidence: 0,
      timestamp: Date.now(),
    };
  }

  // Get dominant emotion and its probability
  const dominantEmotion = Object.keys(expressions).reduce((a, b) =>
    expressions[a as keyof faceapi.FaceExpressions] >
    expressions[b as keyof faceapi.FaceExpressions]
      ? a
      : b
  );
  const confidence =
    expressions[dominantEmotion as keyof faceapi.FaceExpressions];

  // Calculate weighted stress score
  let stressScore = 0;
  let totalWeight = 0;

  Object.keys(EMOTION_WEIGHTS).forEach((emotion) => {
    const weight = EMOTION_WEIGHTS[emotion as keyof typeof EMOTION_WEIGHTS];
    const value = expressions[emotion as keyof faceapi.FaceExpressions];
    // Ensure we're dealing with number values
    if (typeof value === "number") {
      stressScore += weight * value;
      totalWeight += Math.abs(weight) * value;
    }
  });

  // Normalize to 0-100 scale
  const normalizedScore =
    totalWeight > 0 ? ((stressScore / totalWeight + 1) / 2) * 100 : 50; // Default to middle if no data

  // Clamp between 0-100
  const stressIndex = Math.max(0, Math.min(100, normalizedScore));

  return {
    stressIndex,
    dominantEmotion,
    confidence: typeof confidence === "number" ? confidence : 0,
    timestamp: Date.now(),
  };
}

/**
 * Calculate rolling metrics over a window of stress measurements
 * @param metrics Array of stress metrics
 * @returns Rolling statistics
 */
export function calculateRollingMetrics(
  metrics: StressMetrics[]
): RollingMetrics {
  // Use the most recent WINDOW_SIZE samples
  const window = metrics.slice(-WINDOW_SIZE);

  if (window.length === 0) {
    return { mean: 0, std: 0, min: 0, max: 0, volatility: 0 };
  }

  // Extract stress indices
  const values = window.map((m) => m.stressIndex);

  // Calculate mean
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;

  // Calculate standard deviation
  const squaredDiffs = values.map((val) => Math.pow(val - mean, 2));
  const variance =
    squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
  const std = Math.sqrt(variance);

  // Min and max
  const min = Math.min(...values);
  const max = Math.max(...values);

  // Volatility (average of absolute changes between consecutive values)
  let volatility = 0;
  if (values.length > 1) {
    let totalChange = 0;
    for (let i = 1; i < values.length; i++) {
      totalChange += Math.abs(values[i] - values[i - 1]);
    }
    volatility = totalChange / (values.length - 1);
  }

  return { mean, std, min, max, volatility };
}

/**
 * Apply exponential moving average smoothing to stress index
 * @param currentValue Current stress index value
 * @param previousSmoothed Previous smoothed value
 * @param alpha Smoothing factor (0-1, higher = less smoothing)
 * @returns Smoothed value
 */
export function applyEMASmoothing(
  currentValue: number,
  previousSmoothed: number | null,
  alpha = 0.2
): number {
  if (previousSmoothed === null) {
    return currentValue;
  }

  return alpha * currentValue + (1 - alpha) * previousSmoothed;
}
