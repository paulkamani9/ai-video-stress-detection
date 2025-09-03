# AI Video Stress Detection

A privacy-first web application that uses facial expression analysis to detect stress levels in real-time. Built with Next.js and face-api.js, all processing happens locally in your browser.

## 🔒 Privacy First

- **No data transmission**: All processing happens locally in your browser
- **No recording**: Video frames are analyzed in real-time and never stored
- **No tracking**: We don't use analytics or collect personal data
- **Open source**: Full transparency with public code

## ✨ Features

- **Real-time facial expression analysis** using advanced AI models
- **Stress level calculation** with visual gauge (0-100 scale)
- **Historical tracking** with interactive charts
- **Responsive design** that works on desktop and mobile
- **Dark/light mode** support
- **Comprehensive privacy controls** with consent management

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- A modern web browser with camera support

### Installation

```bash
# Clone the repository
git clone https://github.com/paulkamani9/ai-video-stress-detection.git
cd ai-video-stress-detection

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 🧠 How It Works

1. **Face Detection**: Uses TinyFaceDetector to identify faces in video feed
2. **Landmark Detection**: Maps 68 facial landmarks for precise feature tracking
3. **Expression Analysis**: Analyzes 7 basic emotions (happy, sad, angry, fearful, disgusted, surprised, neutral)
4. **Stress Calculation**: Applies weighted algorithms to calculate stress index
5. **Smoothing**: Uses exponential moving averages to reduce noise
6. **Visualization**: Displays results in real-time gauges and charts

## 📊 Stress Index Zones

- **Low Stress (0-40)**: Green zone - Relaxed state
- **Medium Stress (40-70)**: Yellow zone - Moderate stress
- **High Stress (70-100)**: Red zone - High stress levels

## 🛠 Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI/ML**: face-api.js (TensorFlow.js based)
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for data visualization
- **Build Tool**: Turbopack for fast development

## 📁 Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── video/          # Main detection interface
│   ├── about/          # About page
│   ├── privacy/        # Privacy policy
│   └── model-downloader/ # Model management
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── StressGauge.tsx # Stress level gauge
│   ├── StressChart.tsx # Historical chart
│   └── ConsentModal.tsx # Privacy consent
├── hooks/             # Custom React hooks
│   ├── useStressDetection.ts # Main detection logic
│   └── useFaceApiModels.ts   # Model loading
└── lib/               # Utility libraries
    ├── stress-detection.ts   # Stress calculation algorithms
    ├── face-api-utils.ts     # Model loading utilities
    └── model-config.ts       # Configuration
```

## ⚙️ Configuration

### Model Loading

Models are loaded from CDN by default. For offline use:

1. Visit `/model-downloader` page
2. Download required model files
3. Place in `public/models/` directory
4. Update `MODEL_CONFIG` in `src/lib/model-config.ts`

### Environment Variables

No environment variables needed - everything runs client-side!

## 🎯 Performance

- **Target FPS**: 10-15 frames per second
- **Model size**: ~1MB total (all 3 models)
- **Memory usage**: ~50-100MB during processing
- **Supported devices**: Desktop, tablet, mobile with camera

## ⚠️ Limitations

- **Not a medical device**: For informational purposes only
- **Lighting dependent**: Works best in good lighting conditions
- **Individual variation**: Stress expression patterns vary by person
- **Cultural differences**: Facial expressions vary across cultures
- **Experimental**: This is a demonstration of AI capabilities

## 🔧 Development

### Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit

# Build test
npm run build
```

### Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests and ensure build passes
5. Submit a pull request

## 📚 Documentation

- [Design Specification](docs/DESIGN.md) - UI/UX design guidelines
- [Task List](docs/TASKS.md) - Development roadmap
- [Rules](docs/RULES.md) - Code standards and guidelines

## 🐛 Troubleshooting

### Camera Access Issues

- Ensure HTTPS is used (required for camera access)
- Check browser permissions
- Try refreshing the page

### Model Loading Failures

- Check network connection
- Try the model downloader page
- Verify model files are complete

### Performance Issues

- Close other browser tabs
- Ensure good lighting
- Consider using desktop for better performance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Support

- [GitHub Issues](https://github.com/paulkamani9/ai-video-stress-detection/issues)
- [Documentation](docs/)
- [Privacy Policy](/privacy)

## 🙏 Acknowledgments

- [face-api.js](https://github.com/justadudewhohacks/face-api.js) - Core AI functionality
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
