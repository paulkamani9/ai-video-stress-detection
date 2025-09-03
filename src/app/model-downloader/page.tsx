"use client";

import { useState } from "react";
import Link from "next/link";

export default function ModelDownloader() {
  const [downloadStatus, setDownloadStatus] = useState<{
    [key: string]: "pending" | "downloading" | "complete" | "error";
  }>({});

  const downloadModel = async (modelName: string, fileName: string) => {
    setDownloadStatus((prev) => ({ ...prev, [modelName]: "downloading" }));

    try {
      const baseUrl =
        "https://github.com/justadudewhohacks/face-api.js/raw/master/weights";
      const response = await fetch(`${baseUrl}/${fileName}`);

      if (!response.ok) throw new Error(`Failed to fetch ${fileName}`);

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      // Create download link
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadStatus((prev) => ({ ...prev, [modelName]: "complete" }));
    } catch (error) {
      console.error(`Error downloading ${fileName}:`, error);
      setDownloadStatus((prev) => ({ ...prev, [modelName]: "error" }));
    }
  };

  const models = [
    {
      name: "Tiny Face Detector",
      key: "tinyFaceDetector",
      files: [
        "tiny_face_detector_model-shard1",
        "tiny_face_detector_model-weights_manifest.json",
      ],
      description: "Lightweight face detection model for real-time processing",
    },
    {
      name: "Face Landmarks (68 points)",
      key: "faceLandmarks",
      files: [
        "face_landmark_68_model-shard1",
        "face_landmark_68_model-weights_manifest.json",
      ],
      description:
        "Detects 68 facial landmarks for precise facial feature mapping",
    },
    {
      name: "Face Expression Recognition",
      key: "faceExpression",
      files: [
        "face_expression_model-shard1",
        "face_expression_model-weights_manifest.json",
      ],
      description: "Analyzes facial expressions for emotion detection",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors mb-4"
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

          <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-2">
            Face-API.js Model Downloader
          </h1>
          <p className="text-[var(--color-muted)]">
            Download the required AI models for facial expression analysis.
            Models are loaded from the official face-api.js repository.
          </p>
        </div>

        {/* Warning Notice */}
        <div className="bg-[var(--color-warning)] bg-opacity-10 border border-[var(--color-warning)] rounded-lg p-4 mb-8">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-[var(--color-warning)] mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <h3 className="font-semibold text-[var(--color-warning)] mb-1">
                Model Files Required
              </h3>
              <p className="text-sm text-[var(--color-text)]">
                The application currently uses CDN-hosted models from the
                face-api.js repository. If you experience loading issues, you
                can download models locally using the buttons below. After
                download, place the files in your{" "}
                <code className="bg-[var(--color-surface-2)] px-1 rounded">
                  /public/models
                </code>{" "}
                directory.
              </p>
            </div>
          </div>
        </div>

        {/* Models List */}
        <div className="grid gap-6">
          {models.map((model) => (
            <div
              key={model.key}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{model.name}</h3>
                  <p className="text-[var(--color-muted)] mb-3">
                    {model.description}
                  </p>
                  <div className="text-sm text-[var(--color-muted)]">
                    <strong>Files:</strong> {model.files.join(", ")}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  {model.files.map((fileName, index) => (
                    <button
                      key={fileName}
                      onClick={() =>
                        downloadModel(`${model.key}-${index}`, fileName)
                      }
                      disabled={
                        downloadStatus[`${model.key}-${index}`] ===
                        "downloading"
                      }
                      className={`
                        px-4 py-2 rounded-md text-sm font-medium transition-colors min-w-[120px]
                        ${
                          downloadStatus[`${model.key}-${index}`] === "complete"
                            ? "bg-[var(--color-success)] text-white"
                            : downloadStatus[`${model.key}-${index}`] ===
                              "downloading"
                            ? "bg-[var(--color-muted)] text-white cursor-not-allowed"
                            : downloadStatus[`${model.key}-${index}`] ===
                              "error"
                            ? "bg-[var(--color-danger)] text-white"
                            : "bg-[var(--color-primary)] text-[var(--color-primary-ink)] hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)]"
                        }
                      `}
                    >
                      {downloadStatus[`${model.key}-${index}`] === "complete"
                        ? "✓ Downloaded"
                        : downloadStatus[`${model.key}-${index}`] ===
                          "downloading"
                        ? "Downloading..."
                        : downloadStatus[`${model.key}-${index}`] === "error"
                        ? "✗ Failed"
                        : `Download ${
                            fileName.includes("shard") ? "Model" : "Manifest"
                          }`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-[var(--color-surface-2)] rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">
            Installation Instructions
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-[var(--color-muted)]">
            <li>
              Download both the model file (.shard) and manifest file (.json)
              for each model
            </li>
            <li>
              Create a{" "}
              <code className="bg-[var(--color-surface)] px-1 rounded">
                /public/models
              </code>{" "}
              directory in your project root
            </li>
            <li>
              Move all downloaded files to the{" "}
              <code className="bg-[var(--color-surface)] px-1 rounded">
                /public/models
              </code>{" "}
              directory
            </li>
            <li>Restart your development server</li>
            <li>
              Update your model loading code to use local models instead of CDN
            </li>
          </ol>
        </div>

        {/* Current Status */}
        <div className="mt-6 text-center">
          <Link
            href="/video"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-lg hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
          >
            Continue to Stress Detection
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
