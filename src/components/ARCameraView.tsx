'use client';

import { useEffect, useRef, useState } from 'react';
import { useAREngine } from './AREngine';
import ARInfoPanel from './ARInfoPanel';
import { BatikMotif } from '@/data/batikMotifs';

interface ARCameraViewProps {
  motifId: string;
  targetMotif: BatikMotif;
  onBack: () => void;
}

export default function ARCameraView({ motifId, targetMotif, onBack }: ARCameraViewProps) {
  const { status, detectedMotif, fps, videoRef, canvasRef, overlayCanvasRef, startAR, stopAR } =
    useAREngine();
  const [showHelp, setShowHelp] = useState(true);

  useEffect(() => {
    startAR(motifId);
    const t = setTimeout(() => setShowHelp(false), 4000);
    return () => {
      stopAR();
      clearTimeout(t);
    };
  }, [motifId, startAR, stopAR]);

  const isDetected = status === 'detected' && !!detectedMotif;

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Video feed ── */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: status === 'error' ? 'none' : 'block',
        }}
      />

      {/* Hidden canvas for frame processing */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* AR overlay canvas */}
      <canvas
        ref={overlayCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      {/* ── Top HUD ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: '16px',
          background: 'linear-gradient(to bottom, rgba(5,4,10,0.8), transparent)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        {/* Back button */}
        <button
          onClick={() => { stopAR(); onBack(); }}
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            fontSize: 18,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          ←
        </button>

        {/* Status + Title */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 15,
              fontWeight: 700,
              color: '#fff',
              letterSpacing: 0.3,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {targetMotif.name}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: 2,
              color:
                status === 'detected'
                  ? '#00e676'
                  : status === 'scanning'
                  ? '#c9a84c'
                  : status === 'error'
                  ? '#ef5350'
                  : 'rgba(255,255,255,0.5)',
              textTransform: 'uppercase',
              marginTop: 2,
            }}
          >
            {status === 'requesting-camera' && '⟳ Meminta akses kamera...'}
            {status === 'scanning' && '◉ Memindai pola batik...'}
            {status === 'detected' && '✓ Motif terdeteksi!'}
            {status === 'lost' && '◎ Mencari ulang pola...'}
            {status === 'error' && '✕ Error'}
            {status === 'idle' && '○ Siap'}
          </div>
        </div>

        {/* FPS + Recording indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          {status === 'scanning' || status === 'detected' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#ef5350',
                  animation: 'blink 1s step-end infinite',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'rgba(255,255,255,0.6)',
                  letterSpacing: 1,
                }}
              >
                {fps} FPS
              </span>
            </div>
          ) : null}

          {/* UNESCO badge */}
          {targetMotif.unesco && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: '#4fc3f7',
                background: 'rgba(79,195,247,0.15)',
                border: '1px solid rgba(79,195,247,0.3)',
                borderRadius: 20,
                padding: '2px 7px',
                letterSpacing: 1,
              }}
            >
              UNESCO
            </span>
          )}
        </div>
      </div>

      {/* ── Center scan ring (scanning state) ── */}
      {(status === 'scanning' || status === 'lost') && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 15,
            pointerEvents: 'none',
          }}
        >
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="rgba(201,168,76,0.2)"
              strokeWidth="1"
            />
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeDasharray="80 236"
              strokeLinecap="round"
              style={{ animation: 'spinSlow 2s linear infinite', transformOrigin: '60px 60px' }}
            />
            {/* Crosshair lines */}
            <line x1="60" y1="35" x2="60" y2="45" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
            <line x1="60" y1="75" x2="60" y2="85" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
            <line x1="35" y1="60" x2="45" y2="60" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
            <line x1="75" y1="60" x2="85" y2="60" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* ── Help tooltip ── */}
      {showHelp && status === 'scanning' && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -80px)',
            zIndex: 15,
            background: 'rgba(5,4,10,0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderRadius: 12,
            padding: '12px 18px',
            textAlign: 'center',
            animation: 'fadeIn 0.5s ease both',
            pointerEvents: 'none',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              color: 'rgba(255,255,255,0.75)',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Arahkan kamera ke <strong style={{ color: 'var(--gold)' }}>pola batik</strong>
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--text-dim)',
              margin: '4px 0 0',
              letterSpacing: 1,
            }}
          >
            Pastikan pencahayaan cukup
          </p>
        </div>
      )}

      {/* ── Error State ── */}
      {status === 'error' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-void)',
            padding: 32,
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 20 }}>📷</div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              color: 'var(--text-primary)',
              marginBottom: 12,
              textAlign: 'center',
            }}
          >
            Kamera Tidak Tersedia
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: 'var(--text-secondary)',
              textAlign: 'center',
              lineHeight: 1.6,
              maxWidth: 320,
              marginBottom: 28,
            }}
          >
            Pastikan Anda mengizinkan akses kamera di pengaturan browser, lalu coba lagi.
          </p>
          <button
            onClick={() => startAR(motifId)}
            style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.1))',
              border: '1px solid var(--gold)',
              borderRadius: 12,
              color: 'var(--gold)',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
              padding: '12px 24px',
              cursor: 'pointer',
              marginBottom: 12,
            }}
          >
            Coba Lagi
          </button>
          <button
            onClick={() => { stopAR(); onBack(); }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              color: 'var(--text-dim)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: 1.5,
              padding: '10px 20px',
              cursor: 'pointer',
            }}
          >
            Kembali
          </button>
        </div>
      )}

      {/* ── Bottom: AR Info panel ── */}
      <ARInfoPanel motif={isDetected ? detectedMotif! : targetMotif} isVisible={isDetected} />

      {/* ── Bottom HUD (when scanning, not detected) ── */}
      {!isDetected && status === 'scanning' && (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 20,
            padding: '16px 20px 28px',
            background: 'linear-gradient(to top, rgba(5,4,10,0.85), transparent)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Scanning animation */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: 3,
                  height: 16 + i * 4,
                  borderRadius: 2,
                  background: 'var(--gold)',
                  opacity: 0.6,
                  animation: `pulse 1s ease ${i * 0.15}s infinite`,
                }}
              />
            ))}
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--gold)',
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 2,
              }}
            >
              Memindai...
            </div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                color: 'var(--text-dim)',
              }}
            >
              Mencari pola {targetMotif.name}
            </div>
          </div>

          {/* Motif preview pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 20,
              padding: '6px 12px',
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 5,
                background: `linear-gradient(135deg, ${targetMotif.colors[0]}, ${targetMotif.colors[1]})`,
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-secondary)',
                letterSpacing: 0.5,
              }}
            >
              {targetMotif.origin}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
