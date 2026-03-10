/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // MindAR needs single mount

  webpack: (config, { isServer }) => {
    // Handle WASM files needed by MindAR
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    };

    // Exclude server-side from canvas/three
    if (isServer) {
      config.externals = [...(config.externals || []), 'canvas', 'jsdom'];
    }

    return config;
  },

  // Allow cross-origin for camera access in dev
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
