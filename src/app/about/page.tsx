import Link from "next/link";

export default function AboutPage() {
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
            About AI Stress Detection
          </h1>
          <p className="text-[var(--color-muted)]">
            Understanding the technology behind real-time stress monitoring
          </p>
        </div>

        {/* Overview */}
        <section className="mb-12">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4">
              What is AI Stress Detection?
            </h2>
            <p className="text-[var(--color-muted)] text-lg leading-relaxed mb-6">
              This application uses advanced machine learning models to analyze
              facial expressions in real-time, providing insights into stress
              levels through scientifically-backed emotion detection algorithms.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[var(--color-primary)] mb-2">
                  🧠 How It Works
                </h3>
                <ul className="space-y-2 text-sm text-[var(--color-muted)]">
                  <li>• Detects faces using computer vision</li>
                  <li>• Maps 68 facial landmarks</li>
                  <li>• Analyzes micro-expressions</li>
                  <li>• Calculates stress indicators</li>
                  <li>• Provides real-time feedback</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-[var(--color-primary)] mb-2">
                  🔬 The Science
                </h3>
                <ul className="space-y-2 text-sm text-[var(--color-muted)]">
                  <li>• Based on Facial Action Coding System (FACS)</li>
                  <li>• Uses validated emotion recognition models</li>
                  <li>• Employs statistical smoothing algorithms</li>
                  <li>• Considers temporal patterns in expressions</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Technology Stack</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <div className="w-12 h-12 bg-[var(--color-primary)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-[var(--color-primary-ink)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Face-API.js</h3>
              <p className="text-sm text-[var(--color-muted)]">
                Open-source JavaScript library for face detection, recognition,
                and facial expression analysis
              </p>
            </div>

            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <div className="w-12 h-12 bg-[var(--color-success)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Next.js</h3>
              <p className="text-sm text-[var(--color-muted)]">
                React framework providing server-side rendering, routing, and
                optimized performance
              </p>
            </div>

            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <div className="w-12 h-12 bg-[var(--color-warning)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                  <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Recharts</h3>
              <p className="text-sm text-[var(--color-muted)]">
                Composable charting library for creating responsive data
                visualizations
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Key Features</h2>

          <div className="space-y-6">
            <div className="flex gap-4 p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
              <div className="w-10 h-10 bg-[var(--color-primary)] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[var(--color-primary-ink)] font-semibold">
                  1
                </span>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  Real-time Expression Analysis
                </h3>
                <p className="text-[var(--color-muted)]">
                  Processes facial expressions at 10-15 FPS to detect emotional
                  states including anger, fear, sadness, and happiness with high
                  accuracy.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
              <div className="w-10 h-10 bg-[var(--color-success)] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">2</span>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Stress Index Calculation</h3>
                <p className="text-[var(--color-muted)]">
                  Combines multiple emotional indicators using weighted
                  algorithms to produce a 0-100 stress index with three zones:
                  Low (0-40), Medium (40-70), and High (70-100).
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
              <div className="w-10 h-10 bg-[var(--color-warning)] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">3</span>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Statistical Smoothing</h3>
                <p className="text-[var(--color-muted)]">
                  Applies exponential moving averages and rolling statistics to
                  reduce noise and provide stable, actionable stress level
                  indicators.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
              <div className="w-10 h-10 bg-[var(--color-danger)] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">4</span>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  Privacy-First Architecture
                </h3>
                <p className="text-[var(--color-muted)]">
                  All processing happens locally in your browser. No video data,
                  facial features, or personal information ever leaves your
                  device.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="mb-12">
          <div className="bg-[var(--color-warning)] bg-opacity-10 border border-[var(--color-warning)] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-[var(--color-warning)] mb-4">
              Important Limitations
            </h2>
            <ul className="space-y-2 text-[var(--color-text)]">
              <li>
                • <strong>Not a medical device:</strong> This tool is for
                informational purposes only and should not be used for medical
                diagnosis
              </li>
              <li>
                • <strong>Environmental factors:</strong> Lighting conditions,
                camera quality, and angle can affect accuracy
              </li>
              <li>
                • <strong>Individual variation:</strong> People express stress
                differently; baselines may vary significantly
              </li>
              <li>
                • <strong>Cultural differences:</strong> Facial expression
                patterns can vary across different cultural backgrounds
              </li>
              <li>
                • <strong>Experimental technology:</strong> This is a
                demonstration of AI capabilities, not a validated clinical tool
              </li>
            </ul>
          </div>
        </section>

        {/* Open Source */}
        <section className="mb-12">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold mb-4">
              Open Source & Transparent
            </h2>
            <p className="text-[var(--color-muted)] mb-6 max-w-2xl mx-auto">
              This project is completely open source. You can review the code,
              contribute improvements, or adapt it for your own research and
              projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com/paulkamani9/ai-video-stress-detection"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-[var(--color-primary-ink)] rounded-lg hover:bg-[var(--color-primary-ink)] hover:text-[var(--color-primary)] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                    clipRule="evenodd"
                  />
                </svg>
                View Source Code
              </a>
              <Link
                href="/video"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--color-border)] text-[var(--color-text)] rounded-lg hover:bg-[var(--color-surface-2)] transition-colors"
              >
                Try the Application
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
        </section>
      </div>
    </div>
  );
}
