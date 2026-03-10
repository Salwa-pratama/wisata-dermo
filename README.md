# 🧵 Batik AR Scanner — Next.js Augmented Reality App

A production-ready Web AR application that recognizes batik motifs using device camera and displays augmented reality overlays with historical and philosophical information.

---

## 🏗️ Architecture

```
Camera Feed (WebRTC)
    ↓
Canvas Frame Analysis (Web Canvas API)
    ↓
Color + Variance Detection → Pattern Matching
    ↓
AR Canvas Overlay (2D Canvas) + Three.js 3D Overlay (R3F)
    ↓
Info Panel (React + Framer Motion)
```

## 📦 Prerequisites

- Node.js 18+ (required for Next.js 14)
- npm or yarn
- Modern browser with camera support (Chrome 88+, Safari 14+, Firefox 84+)
- HTTPS or localhost (required for camera API)

---

## 🚀 Quick Start

### 1. Create Next.js Project

```bash
npx create-next-app@14 batik-ar-scanner \
  --typescript \
  --eslint \
  --app \
  --src-dir \
  --no-tailwind \
  --import-alias "@/*"

cd batik-ar-scanner
```

### 2. Install All Dependencies

```bash
# Core AR + 3D libraries
npm install three @react-three/fiber @react-three/drei

# Animation
npm install framer-motion

# Utility
npm install clsx

# TypeScript types
npm install -D @types/three
```

> **Note on MindAR**: The current implementation uses native WebRTC + Canvas API for detection,
> which works in all browsers without WASM. To add full MindAR image tracking:

```bash
# Optional: Full MindAR image tracking (requires .mind target files)
npm install mindar-image-three
```

### 3. Copy Project Files

Copy all files from this project into your Next.js project:

```
src/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BatikARApp.tsx        ← Main orchestrator
│   ├── MotifSelector.tsx     ← Home/selection screen
│   ├── ARCameraView.tsx      ← Camera + HUD
│   ├── AREngine.ts           ← Core detection engine
│   ├── ARInfoPanel.tsx       ← Slide-up info card
│   └── ARThreeOverlay.tsx    ← Three.js 3D overlay
├── data/
│   └── batikMotifs.ts        ← Batik database
└── styles/
    └── globals.css           ← Design system
```

### 4. Update next.config.js

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    };
    return config;
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
      ],
    }];
  },
};
module.exports = nextConfig;
```

### 5. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

---

## 📱 How to Use

1. **Open** the app in your browser
2. **Select** a batik motif from the home screen
3. **Allow** camera permissions when prompted
4. **Point** the camera at a batik fabric with sufficient lighting
5. **Watch** the AR overlay appear with animated information panels

---

## 🔧 Adding Real MindAR Image Tracking

For production-grade tracking anchored to actual batik images:

### Step 1: Generate .mind target files

```bash
# Install MindAR compiler CLI
npx mindar-image-compiler

# Or use the web compiler:
# https://hiukim.github.io/mind-ar-js-doc/tools/compile
```

### Step 2: Train your targets
1. Go to https://hiukim.github.io/mind-ar-js-doc/tools/compile
2. Upload photos of each batik motif
3. Download the generated `.mind` file
4. Place in `public/targets/kawung.mind`, etc.

### Step 3: Replace AREngine.ts with MindAR

```typescript
// In ARCameraView.tsx, replace useAREngine with:
import { MindARThree } from 'mindar-image-three';

const mindarThree = new MindARThree({
  container: containerRef.current,
  imageTargetSrc: '/targets/kawung.mind',
});

const { renderer, scene, camera } = mindarThree;

const anchor = mindarThree.addAnchor(0);
anchor.onTargetFound = () => setStatus('detected');
anchor.onTargetLost = () => setStatus('lost');

// Add Three.js objects to anchor.group
const geometry = new THREE.PlaneGeometry(1, 1);
anchor.group.add(mesh);

await mindarThree.start();
renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});
```

---

## 🎨 Customizing Batik Database

Add new motifs in `src/data/batikMotifs.ts`:

```typescript
{
  id: 'sogan',
  name: 'Batik Sogan',
  nameLocal: 'ꦱꦺꦴꦒꦤ꧀',
  origin: 'Surakarta',
  province: 'Jawa Tengah',
  discovered: 'Abad ke-19',
  dynasty: 'Kasunanan Surakarta',
  philosophy: 'Melambangkan kebijaksanaan...',
  philosophyShort: 'Kebijaksanaan & keanggunan',
  colors: ['#5d4037', '#a1887f', '#d7ccc8', '#fff8f1'],
  accentColor: '#8d6e63',
  rarity: 'Langka',
  usage: 'Batik klasik Solo',
  usageList: ['Pakaian Adat', 'Upacara Resmi'],
  unesco: false,
  symbol: '❋',
  targetFile: '/targets/sogan.mind',
  description: '...',
  funFact: '...',
}
```

---

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel

# Or connect GitHub repo at vercel.com
# Note: Camera requires HTTPS - Vercel provides this automatically
```

---

## 📚 Key Libraries

| Library | Version | Purpose |
|---------|---------|---------|
| `next` | 14.x | App framework, routing, SSR |
| `three` | 0.165 | 3D WebGL engine |
| `@react-three/fiber` | 8.x | React renderer for Three.js |
| `@react-three/drei` | 9.x | Three.js helpers (Text, Float, Sparkles) |
| `framer-motion` | 11.x | UI animations |
| `mindar-image-three` | 1.6 | Image target tracking (optional upgrade) |

---

## 🔬 Detection Algorithm

Current implementation uses **Lightweight Color + Variance Analysis**:

```
1. Capture video frame to Canvas
2. Sample center 60% crop (focuses on batik area)
3. Calculate average RGB of sample
4. Measure pixel variance (texture complexity)
5. If variance > threshold → Pattern detected
6. Map average color to closest batik motif
7. Render AR overlays
```

For production, upgrade to **TensorFlow.js MobileNet** or **MindAR** for per-image accuracy.

---

## 🗂️ Supported Motifs (v1.0)

| Motif | Origin | Rarity | UNESCO |
|-------|--------|--------|--------|
| Kawung | Yogyakarta | Sangat Langka | ✅ |
| Parang | Solo | Langka | ✅ |
| Mega Mendung | Cirebon | Terkenal | ✅ |
| Truntum | Solo | Langka | ❌ |
| Sidomukti | Solo | Umum | ❌ |
