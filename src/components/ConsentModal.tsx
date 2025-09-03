"use client";

import Link from "next/link";

interface ConsentModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export function ConsentModal({
  isOpen,
  onAccept,
  onDecline,
}: ConsentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--color-surface)] rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[var(--color-primary)] rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-[var(--color-primary-ink)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-text)]">
                Camera Access Required
              </h2>
              <p className="text-[var(--color-muted)] text-sm">
                Permission needed for facial expression analysis
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 mb-6">
            <div className="bg-[var(--color-success)] bg-opacity-10 border border-[var(--color-success)] rounded-lg p-4">
              <h3 className="font-semibold text-[var(--color-success)] mb-2">
                🔒 Your Privacy is Protected
              </h3>
              <ul className="text-sm text-[var(--color-text)] space-y-1">
                <li>• All processing happens locally in your browser</li>
                <li>• No video data is ever recorded or stored</li>
                <li>• No data is transmitted to external servers</li>
                <li>• You can revoke permission at any time</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--color-text)] mb-2">
                How We Use Your Camera:
              </h3>
              <ul className="text-sm text-[var(--color-muted)] space-y-2 ml-4">
                <li>
                  <strong>Face Detection:</strong> We identify faces in your
                  camera feed
                </li>
                <li>
                  <strong>Expression Analysis:</strong> We analyze facial
                  expressions to detect stress indicators
                </li>
                <li>
                  <strong>Real-time Processing:</strong> All analysis happens
                  instantly without storing data
                </li>
              </ul>
            </div>

            <div className="bg-[var(--color-warning)] bg-opacity-10 border border-[var(--color-warning)] rounded-lg p-4">
              <h3 className="font-semibold text-[var(--color-warning)] mb-2">
                Important Notice
              </h3>
              <p className="text-sm text-[var(--color-text)]">
                This tool is for informational purposes only and should not be
                used for medical diagnosis. Results may vary based on lighting,
                camera quality, and individual differences.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onAccept}
              className="flex-1 px-6 py-3 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-lg font-medium hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
            >
              I Understand and Agree
            </button>
            <button
              onClick={onDecline}
              className="flex-1 px-6 py-3 border border-[var(--color-border)] text-[var(--color-text)] rounded-lg font-medium hover:bg-[var(--color-surface-2)] transition-colors"
            >
              Not Now
            </button>
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/privacy"
              className="text-sm text-[var(--color-primary)] hover:underline"
            >
              Read our complete Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
