import Link from "next/link";

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-[var(--color-muted)]">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-[var(--color-success)] bg-opacity-10 border border-[var(--color-success)] rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-[var(--color-success)] mb-3">
              🔒 Privacy-First Design
            </h2>
            <p className="text-[var(--color-text)] mb-0">
              This application is built with privacy as the core principle. All
              processing happens locally in your browser, and absolutely no
              video data or personal information is transmitted to external
              servers.
            </p>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Data Collection and Processing
            </h2>

            <h3 className="text-xl font-medium mb-3">What We Do NOT Collect</h3>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-muted)] mb-6">
              <li>Video recordings or images from your camera</li>
              <li>Facial recognition data or biometric identifiers</li>
              <li>Personal information or identifying data</li>
              <li>Usage analytics or tracking data</li>
              <li>Any data transmitted to external servers</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Local Processing Only</h3>
            <p className="text-[var(--color-muted)] mb-4">
              All facial expression analysis happens entirely within your web
              browser using JavaScript and WebAssembly. The AI models are loaded
              once and run locally on your device. No frames from your camera
              ever leave your browser.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Camera Access</h2>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-muted)]">
              <li>
                Camera access is requested only when you explicitly enable the
                stress detection feature
              </li>
              <li>
                You can revoke camera permissions at any time through your
                browser settings
              </li>
              <li>
                The camera stream is processed in real-time and never stored or
                cached
              </li>
              <li>
                No screenshots, recordings, or persistent data are created
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Storage</h2>
            <p className="text-[var(--color-muted)] mb-4">
              The application may store minimal, non-identifying data locally in
              your browser, such as:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-muted)]">
              <li>User preferences (like UI settings)</li>
              <li>
                Temporary stress level data for charts (cleared when you close
                the browser)
              </li>
              <li>AI model files (downloaded once for offline use)</li>
            </ul>
            <p className="text-[var(--color-muted)] mt-4">
              This data remains on your device and is never transmitted
              elsewhere.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Third-Party Services
            </h2>
            <p className="text-[var(--color-muted)] mb-4">
              This application uses:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-muted)]">
              <li>
                <strong>face-api.js:</strong> Open-source library for facial
                expression analysis (runs locally)
              </li>
              <li>
                <strong>Model CDN:</strong> AI models are loaded from the
                official face-api.js GitHub repository
              </li>
              <li>
                <strong>No analytics:</strong> We do not use Google Analytics,
                Facebook Pixel, or any tracking services
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Security</h2>
            <p className="text-[var(--color-muted)] mb-4">
              Security measures include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-muted)]">
              <li>HTTPS encryption for all connections</li>
              <li>No server-side processing or data storage</li>
              <li>Open-source codebase available for security review</li>
              <li>Regular dependency updates for security patches</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p className="text-[var(--color-muted)]">
              If you have any questions about this privacy policy or the
              application, please contact us through our
              <a
                href="https://github.com/paulkamani9/ai-video-stress-detection"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] hover:underline ml-1"
              >
                GitHub repository
              </a>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Changes to This Policy
            </h2>
            <p className="text-[var(--color-muted)]">
              Any changes to this privacy policy will be posted on this page. We
              encourage you to review this policy periodically for any changes.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/video"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-lg hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
          >
            Start Stress Detection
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
