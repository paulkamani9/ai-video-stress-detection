"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col">
      {/* Header */}
      <header className="p-6 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-semibold text-[var(--color-primary)]">
            AI Stress Detection
          </h1>
          <p className="text-[var(--color-muted)] text-sm mt-1">
            Real-time facial expression analysis for stress monitoring
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Hero Section */}
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto bg-[var(--color-primary)] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-10 h-10 text-[var(--color-primary-ink)]"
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

            <h2 className="text-4xl font-bold text-[var(--color-text)] mb-4">
              Monitor Your Stress Levels
            </h2>

            <p className="text-lg text-[var(--color-muted)] leading-relaxed max-w-xl mx-auto">
              Using advanced AI facial recognition, we analyze your expressions
              in real-time to provide insights into your stress levels. Safe,
              private, and processed entirely in your browser.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 my-12">
            <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
              <div className="w-8 h-8 bg-[var(--color-success)] rounded-lg flex items-center justify-center mb-3">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">100% Private</h3>
              <p className="text-sm text-[var(--color-muted)]">
                All processing happens locally in your browser. No data is sent
                to servers.
              </p>
            </div>

            <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
              <div className="w-8 h-8 bg-[var(--color-warning)] rounded-lg flex items-center justify-center mb-3">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Real-time Analysis</h3>
              <p className="text-sm text-[var(--color-muted)]">
                Get instant feedback on your stress levels with live facial
                expression analysis.
              </p>
            </div>

            <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
              <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center mb-3">
                <svg
                  className="w-4 h-4 text-[var(--color-primary-ink)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                  <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Visual Insights</h3>
              <p className="text-sm text-[var(--color-muted)]">
                Interactive gauges and charts to track your stress patterns over
                time.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="space-y-4">
            <Link
              href="/video"
              className={`
                inline-flex items-center gap-3 px-8 py-4 
                bg-[var(--color-primary)] text-[var(--color-primary-ink)] 
                rounded-lg font-semibold text-lg
                transition-all duration-200 
                hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)]
                border-2 border-[var(--color-primary)]
                ${isHovered ? "transform scale-105 shadow-lg" : ""}
              `}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Begin Checking for Stress
            </Link>

            <p className="text-xs text-[var(--color-muted)] max-w-md mx-auto">
              By proceeding, you agree to allow camera access for facial
              analysis. You can revoke permission at any time.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-[var(--color-muted)]">
            © 2025 AI Stress Detection. Built with privacy in mind.
          </div>
          <div className="flex gap-6 text-sm">
            <Link
              href="/privacy"
              className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/about"
              className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              About
            </Link>
            <Link
              href="/model-downloader"
              className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              Model Downloader
            </Link>
            <a
              href="https://github.com/paulkamani9/ai-video-stress-detection"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              Source Code
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
