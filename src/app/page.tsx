'use client';

import dynamic from 'next/dynamic';

// Dynamically import to avoid SSR issues with WebGL/Camera APIs
const BatikARApp = dynamic(() => import('@/components/BatikARApp'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#05040a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 20,
        fontFamily: 'serif',
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          border: '2px solid rgba(201,168,76,0.3)',
          borderTop: '2px solid #c9a84c',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: 'rgba(201,168,76,0.6)', letterSpacing: 4, fontSize: 12, textTransform: 'uppercase' }}>
        Memuat Aplikasi
      </p>
    </div>
  ),
});

export default function Home() {
  return <BatikARApp />;
}
