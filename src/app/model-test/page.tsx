"use client";

import { useState } from "react";

export default function ModelTestPage() {
  const [testResult, setTestResult] = useState<string>("Not tested");
  const [loading, setLoading] = useState(false);

  const testModelAccess = async () => {
    setLoading(true);
    setTestResult("Starting tests...\n");

    try {
      // Test 1: Check if model files are accessible
      setTestResult((prev) => prev + "📁 Testing model file access...\n");

      const testUrls = [
        "/models/tiny_face_detector_model-weights_manifest.json",
        "/models/face_landmark_68_model-weights_manifest.json",
        "/models/face_expression_model-weights_manifest.json",
        "/models/tiny_face_detector_model-shard1",
        "/models/face_landmark_68_model-shard1",
        "/models/face_expression_model-shard1",
      ];

      for (const url of testUrls) {
        try {
          const response = await fetch(url);
          if (response.ok) {
            if (url.includes(".json")) {
              const data = await response.json();
              setTestResult(
                (prev) =>
                  prev +
                  `✅ ${url} - OK (${JSON.stringify(data).length} bytes)\n`
              );
            } else {
              const blob = await response.blob();
              setTestResult(
                (prev) => prev + `✅ ${url} - OK (${blob.size} bytes)\n`
              );
            }
          } else {
            setTestResult(
              (prev) => prev + `❌ ${url} - HTTP ${response.status}\n`
            );
          }
        } catch (error) {
          setTestResult((prev) => prev + `❌ ${url} - Error: ${error}\n`);
        }
      }

      // Test 2: Import face-api
      setTestResult((prev) => prev + "\n🧠 Testing face-api.js import...\n");
      const faceapi = await import("face-api.js");
      setTestResult((prev) => prev + `✅ face-api.js imported successfully\n`);

      // Test 3: Try to load models with face-api
      setTestResult(
        (prev) => prev + "\n⚙️ Testing model loading with face-api...\n"
      );

      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        setTestResult((prev) => prev + `✅ TinyFaceDetector loaded\n`);
      } catch (error) {
        setTestResult(
          (prev) => prev + `❌ TinyFaceDetector failed: ${error}\n`
        );
      }

      try {
        await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
        setTestResult((prev) => prev + `✅ FaceLandmark68Net loaded\n`);
      } catch (error) {
        setTestResult(
          (prev) => prev + `❌ FaceLandmark68Net failed: ${error}\n`
        );
      }

      try {
        await faceapi.nets.faceExpressionNet.loadFromUri("/models");
        setTestResult((prev) => prev + `✅ FaceExpressionNet loaded\n`);
      } catch (error) {
        setTestResult(
          (prev) => prev + `❌ FaceExpressionNet failed: ${error}\n`
        );
      }

      setTestResult((prev) => prev + "\n🎉 All tests completed!\n");
    } catch (error) {
      setTestResult((prev) => prev + `\n💥 Critical error: ${error}\n`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Model Loading Test</h1>

        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6 mb-6">
          <button
            onClick={testModelAccess}
            disabled={loading}
            className="px-6 py-3 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-lg disabled:opacity-50"
          >
            {loading ? "Testing..." : "Test Model Access"}
          </button>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Test Results:</h3>
          <pre className="whitespace-pre-wrap text-sm">{testResult}</pre>
        </div>
      </div>
    </div>
  );
}
