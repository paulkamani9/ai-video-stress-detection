"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import * as faceapi from "face-api.js";
import { useStressDetection } from "@/hooks/useStressDetection";
import { StressGauge } from "@/components/StressGauge";
import { StressChart } from "@/components/StressChart";
import { ConsentModal } from "@/components/ConsentModal";
import { useFaceApiModels } from "@/hooks/useFaceApiModels";

export default function VideoPage() {
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const {
    loading: isModelLoading,
    loaded: modelsLoaded,
    error: modelLoadError,
    reload,
    retryCount,
  } = useFaceApiModels();
  const [stressHistory, setStressHistory] = useState<
    Array<{ value: number; timestamp: number }>
  >([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // model loading is handled by useFaceApiModels hook

  // Set up video stream when camera is enabled and cleanup when disabled/unmount
  useEffect(() => {
    let mounted = true;

    const startVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
        });
        if (!mounted || !videoRef.current) return;
        videoRef.current.srcObject = stream;
      } catch (error) {
        console.error("Error accessing camera:", error);
      }
    };

    if (cameraEnabled && videoRef.current && !videoRef.current.srcObject) {
      startVideo();
    }

    return () => {
      mounted = false;
      // Capture stream and video element at cleanup time to avoid stale refs
      const video = videoRef.current;
      if (video?.srcObject) {
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        video.srcObject = null;
      }
    };
  }, [cameraEnabled]);

  // Use our custom hook for stress detection
  const stressResult = useStressDetection({
    videoRef,
    enabled: cameraEnabled && modelsLoaded,
    modelLoaded: modelsLoaded,
  });

  // Draw face detections on canvas
  useEffect(() => {
    if (
      !videoRef.current ||
      !canvasRef.current ||
      !modelsLoaded ||
      !cameraEnabled ||
      !stressResult.detections
    )
      return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    // Ensure canvas uses the video's internal resolution for crisp drawing
    const vidW = video.videoWidth || video.clientWidth;
    const vidH = video.videoHeight || video.clientHeight;
    if (canvas.width !== vidW || canvas.height !== vidH) {
      canvas.width = vidW;
      canvas.height = vidH;
    }

    const displaySize = { width: vidW, height: vidH };
    faceapi.matchDimensions(canvas, displaySize);

    // Draw results on canvas
    const resizedDetections = faceapi.resizeResults(
      stressResult.detections,
      displaySize
    );
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      faceapi.draw.drawDetections(canvas, resizedDetections);
      faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
      faceapi.draw.drawFaceExpressions(canvas, resizedDetections);
    }
  }, [stressResult.detections, cameraEnabled, modelsLoaded]);

  // Update stress history for chart
  useEffect(() => {
    if (typeof stressResult.smoothedStressIndex !== "number") return;

    setStressHistory((prev) => {
      const next = [
        ...prev,
        { value: stressResult.smoothedStressIndex, timestamp: Date.now() },
      ].slice(-300);
      return next;
    });
  }, [stressResult.smoothedStressIndex]);

  const handleEnableCamera = () => {
    if (!consentGiven) {
      setShowConsentModal(true);
    } else {
      setCameraEnabled(true);
    }
  };

  const handleConsentAccept = () => {
    setConsentGiven(true);
    setShowConsentModal(false);
    setCameraEnabled(true);
  };

  const handleConsentDecline = () => {
    setShowConsentModal(false);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-4 md:p-8">
      {/* Header with back button */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>
        </div>
        <h1 className="text-2xl font-semibold text-[var(--color-primary)]">
          Stress Detection Analysis
        </h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">
          Real-time monitoring of your stress levels through facial expression
          analysis
        </p>
      </div>

      {!cameraEnabled ? (
        <>
          <ConsentModal
            isOpen={showConsentModal}
            onAccept={handleConsentAccept}
            onDecline={handleConsentDecline}
          />
          <div className="max-w-md mx-auto p-6 bg-[var(--color-surface)] rounded-lg shadow-md text-center">
            <h1 className="text-2xl font-semibold mb-4">Enable Camera</h1>
            <p className="text-[var(--color-muted)] mb-6">
              To proceed, please enable your camera. We respect your privacy and
              do not store any video data.
            </p>
            <button
              onClick={handleEnableCamera}
              className="px-4 py-2 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-md hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
            >
              Enable Camera
            </button>
          </div>
        </>
      ) : (
        <div className="max-w-6xl mx-auto">
          {/* Debug info when models are not loaded */}
          {!modelsLoaded && !isModelLoading && !modelLoadError && (
            <div className="mb-4 p-4 bg-[var(--color-warning)] bg-opacity-10 border border-[var(--color-warning)] rounded-lg">
              <p className="text-sm text-[var(--color-text)]">
                ⚠️ Models not loaded yet. Check browser console for details.
              </p>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Video and detection */}
            <div className="w-full lg:w-2/3 relative">
              {(isModelLoading || modelLoadError) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-lg z-10">
                  {isModelLoading ? (
                    <>
                      <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mb-4"></div>
                      <div className="text-white text-center px-4">
                        <p className="text-lg font-medium">
                          Loading AI models...
                        </p>
                        <p className="text-sm opacity-80">
                          {retryCount > 0
                            ? `Retry attempt ${retryCount + 1}/4`
                            : "This may take 5-10 seconds on first visit"}
                        </p>
                        <p className="text-xs opacity-60 mt-2">
                          Loading from local models first
                        </p>
                      </div>
                    </>
                  ) : modelLoadError ? (
                    <div className="text-white text-center px-4 max-w-md">
                      <p className="text-lg font-medium mb-2">
                        Failed to load models
                      </p>
                      <p className="text-sm opacity-80 mb-4">
                        {modelLoadError}
                      </p>
                      {retryCount > 0 && (
                        <p className="text-xs opacity-60 mb-4">
                          Failed after {retryCount + 1} attempts
                        </p>
                      )}
                      <button
                        onClick={reload}
                        className="px-4 py-2 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-md hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
                      >
                        Try Again
                      </button>
                    </div>
                  ) : null}
                </div>
              )}
              <div className="relative">
                <video
                  ref={videoRef}
                  className="w-full rounded-lg border border-[var(--color-border)]"
                  autoPlay
                  playsInline
                  muted
                  width="720"
                  height="560"
                ></video>
                <canvas
                  ref={canvasRef}
                  className="absolute top-0 left-0 w-full h-full"
                />
                {modelsLoaded && (
                  <div className="absolute top-4 right-4 bg-[var(--color-surface)] text-[var(--color-muted)] px-2 py-1 rounded text-sm">
                    FPS: {stressResult.fps}
                  </div>
                )}
              </div>
            </div>

            {/* Analytics panel */}
            <div className="w-full lg:w-1/3 bg-[var(--color-surface)] p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Stress Analysis</h2>

              {/* Stress gauge */}
              <div className="mb-6">
                <StressGauge value={stressResult.smoothedStressIndex} />
              </div>

              {/* Stress chart */}
              <div className="mb-6">
                <h3 className="text-sm text-[var(--color-muted)] mb-2">
                  Stress Over Time
                </h3>
                <StressChart data={stressHistory} height={180} />
              </div>

              {/* Stats */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm text-[var(--color-muted)]">
                    Dominant Emotion
                  </h3>
                  <p className="font-medium capitalize">
                    {stressResult.dominantEmotion}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm text-[var(--color-muted)]">Metrics</h3>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <span className="text-xs text-[var(--color-muted)]">
                        Mean:
                      </span>
                      <span className="ml-1 font-medium">
                        {stressResult.rollingMetrics.mean.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-muted)]">
                        Std Dev:
                      </span>
                      <span className="ml-1 font-medium">
                        {stressResult.rollingMetrics.std.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-muted)]">
                        Min:
                      </span>
                      <span className="ml-1 font-medium">
                        {stressResult.rollingMetrics.min.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-muted)]">
                        Max:
                      </span>
                      <span className="ml-1 font-medium">
                        {stressResult.rollingMetrics.max.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-muted)]">
                        Volatility:
                      </span>
                      <span className="ml-1 font-medium">
                        {stressResult.rollingMetrics.volatility.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-[var(--color-surface-2)] rounded-lg text-sm text-[var(--color-muted)]">
            <p>
              <strong>Privacy Notice:</strong> All processing is done locally in
              your browser. No video data is stored or transmitted over the
              network.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
