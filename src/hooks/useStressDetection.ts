import { useState, useEffect, useRef, useCallback } from "react";
import * as faceapi from "face-api.js";
import {
  calculateStressMetrics,
  calculateRollingMetrics,
  applyEMASmoothing,
} from "@/lib/stress-detection";

interface UseStressDetectionProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  enabled: boolean;
  modelLoaded: boolean;
}

interface DetectionResult {
  stressIndex: number;
  smoothedStressIndex: number;
  dominantEmotion: string;
  confidence: number;
  fps: number;
  isProcessing: boolean;
  error: string | null;
  rollingMetrics: {
    mean: number;
    std: number;
    min: number;
    max: number;
    volatility: number;
  };
  detections: Array<
    faceapi.WithFaceExpressions<
      faceapi.WithFaceLandmarks<faceapi.WithFaceDetection<unknown>>
    >
  > | null;
}

export function useStressDetection({
  videoRef,
  enabled,
  modelLoaded,
}: UseStressDetectionProps) {
  const isRunningRef = useRef(false);
  const requestIdRef = useRef<number | null>(null);
  type Metric = {
    stressIndex: number;
    dominantEmotion: string;
    confidence: number;
    timestamp: number;
  };
  const metricsHistoryRef = useRef<Metric[]>([]);
  const previousSmoothedRef = useRef<number | null>(null);
  const fpsRef = useRef({ count: 0, lastTime: Date.now(), value: 0 });

  const [result, setResult] = useState<DetectionResult>({
    stressIndex: 0,
    smoothedStressIndex: 0,
    dominantEmotion: "unknown",
    confidence: 0,
    fps: 0,
    isProcessing: false,
    error: null,
    rollingMetrics: {
      mean: 0,
      std: 0,
      min: 0,
      max: 0,
      volatility: 0,
    },
    detections: null,
  });

  // Stable loop function that reads refs and updates state
  const detectLoop = useCallback(async () => {
    if (!videoRef.current || !enabled || !modelLoaded) return;

    try {
      const detections = await faceapi
        .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions();

      // FPS accounting
      fpsRef.current.count++;
      const now = Date.now();
      if (now - fpsRef.current.lastTime >= 1000) {
        fpsRef.current.value = fpsRef.current.count;
        fpsRef.current.count = 0;
        fpsRef.current.lastTime = now;
      }

      if (detections && detections.length > 0) {
        const faceMetrics = calculateStressMetrics(detections[0].expressions);

        // push and cap
        metricsHistoryRef.current.push(faceMetrics);
        if (metricsHistoryRef.current.length > 100) {
          metricsHistoryRef.current = metricsHistoryRef.current.slice(-100);
        }

        const rollingMetrics = calculateRollingMetrics(
          metricsHistoryRef.current
        );
        const smoothedStressIndex = applyEMASmoothing(
          faceMetrics.stressIndex,
          previousSmoothedRef.current
        );
        previousSmoothedRef.current = smoothedStressIndex;

        // Update result state
        setResult({
          stressIndex: faceMetrics.stressIndex,
          smoothedStressIndex,
          dominantEmotion: faceMetrics.dominantEmotion,
          confidence: faceMetrics.confidence,
          fps: fpsRef.current.value,
          isProcessing: true,
          error: null,
          rollingMetrics,
          detections,
        });
      }
    } catch (error) {
      console.error("Error in face detection loop:", error);
      setResult((prev) => ({
        ...prev,
        error:
          error instanceof Error ? error.message : "Unknown detection error",
        isProcessing: false,
      }));
    }

    if (isRunningRef.current) {
      requestIdRef.current = requestAnimationFrame(detectLoop);
    }
  }, [videoRef, enabled, modelLoaded]);

  // Start / stop management
  useEffect(() => {
    if (enabled && modelLoaded) {
      if (!isRunningRef.current) {
        isRunningRef.current = true;
        requestIdRef.current = requestAnimationFrame(detectLoop);
      }
    } else {
      isRunningRef.current = false;
      if (requestIdRef.current) {
        cancelAnimationFrame(requestIdRef.current);
        requestIdRef.current = null;
      }
    }

    return () => {
      isRunningRef.current = false;
      if (requestIdRef.current) {
        cancelAnimationFrame(requestIdRef.current);
        requestIdRef.current = null;
      }
    };
  }, [enabled, modelLoaded, detectLoop]);

  return result;
}
