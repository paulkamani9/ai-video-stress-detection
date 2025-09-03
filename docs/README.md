# AI Video Stress Detection

## Project Description

This project aims to create a Next.js application that detects stress levels from video input using face-api.js. The application will analyze facial expressions frame-by-frame, compute rolling features, and apply a simple stress heuristic. The UI will include a gauge and chart for visualization, and the app will prioritize user consent and privacy.

## Features

- Real-time facial expression analysis using face-api.js.
- Stress detection based on rolling features and heuristics.
- Smoothing algorithms for better visualization.
- User-friendly UI with a gauge and chart.
- Consent text and disabled recording by default.

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/paulkamani9/ai-video-stress-detection.git
   ```
2. Navigate to the project directory:
   ```bash
   cd ai-video-stress-detection
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage Instructions

1. Open the application in your browser at `http://localhost:3000`.
2. Follow the on-screen instructions to enable video input.
3. Review the stress detection results on the gauge and chart.

## Contribution Guidelines

See `CONTRIBUTING.md` for detailed guidelines.

## Code Style Guidelines

- Use ESLint and Prettier for consistent code formatting.
- Follow Next.js and React best practices.

## Branching and Commit Message Conventions

- **Branching**: Use `feature/<task-name>` for new features.
- **Commit Messages**: Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat`: A new feature.
  - `fix`: A bug fix.
  - `docs`: Documentation changes.
  - `style`: Code style changes (formatting, etc.).
  - `test`: Adding or updating tests.

## Pull Request Process

1. Create a feature branch.
2. Implement the feature and write tests.
3. Submit a pull request with a detailed description.
4. Address review comments and merge after approval.

## Testing Requirements

- Write unit tests for all components and functions.
- Test the app manually in different environments (e.g., lighting conditions).

## Deadlines or Milestones

- Define deadlines for each subtask in `TASKS.md`.

## Dependencies

- Next.js
- face-api.js
- Chart.js (for visualization)

---

For more details, see the `docs` folder.
