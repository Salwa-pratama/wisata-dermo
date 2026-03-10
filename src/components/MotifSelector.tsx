'use client';

import { useState } from 'react';
import { BATIK_MOTIFS, BatikMotif } from '@/data/batikMotifs';

interface MotifSelectorProps {
  onSelect: (motifId: string) => void;
}

export default function MotifSelector({ onSelect }: MotifSelectorProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (motif: BatikMotif) => {
    setSelected(motif.id);
    setTimeout(() => onSelect(motif.id), 300);
  };

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'var(--bg-void)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative background pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(201,168,76,0.04) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(201,168,76,0.03) 0%, transparent 50%),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(201,168,76,0.015) 40px,
              rgba(201,168,76,0.015) 41px
            )
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div
        style={{
          padding: '32px 24px 20px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          animation: 'fadeIn 0.8s ease both',
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 2,
              height: 32,
              background: 'linear-gradient(180deg, transparent, var(--gold), transparent)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: 4,
              color: 'var(--gold)',
              textTransform: 'uppercase',
            }}
          >
            Augmented Reality
          </span>
          <div
            style={{
              width: 2,
              height: 32,
              background: 'linear-gradient(180deg, transparent, var(--gold), transparent)',
            }}
          />
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(24px, 6vw, 40px)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.5px',
            lineHeight: 1.1,
            marginBottom: 8,
            background: 'linear-gradient(135deg, #f5f0e8 30%, #c9a84c 70%, #f5f0e8 100%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'goldShimmer 4s linear infinite',
          }}
        >
          Batik AR Scanner
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            maxWidth: 360,
            margin: '0 auto',
          }}
        >
          Pilih motif yang ingin di-scan, lalu arahkan kamera ke kain batik
        </p>
      </div>

      {/* Motif Grid */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 16px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 12,
          alignContent: 'start',
        }}
      >
        {BATIK_MOTIFS.map((motif, index) => {
          const isHovered = hovered === motif.id;
          const isSelected = selected === motif.id;

          return (
            <button
              key={motif.id}
              onClick={() => handleSelect(motif)}
              onMouseEnter={() => setHovered(motif.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: isHovered || isSelected
                  ? `linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.03))`
                  : 'rgba(255,255,255,0.02)',
                border: `1px solid ${isHovered || isSelected ? 'rgba(201,168,76,0.4)' : 'rgba(201,168,76,0.1)'}`,
                borderRadius: 16,
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: isHovered
                  ? '0 8px 32px rgba(201,168,76,0.1)'
                  : '0 2px 8px rgba(0,0,0,0.3)',
                animation: `fadeIn 0.6s ease ${index * 0.08}s both`,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Color accent bar */}
              <div
                style={{
                  height: 3,
                  background: `linear-gradient(90deg, ${motif.colors[0]}, ${motif.colors[2] || motif.colors[1]})`,
                  opacity: isHovered ? 1 : 0.6,
                  transition: 'opacity 0.3s',
                }}
              />

              <div style={{ padding: '16px 18px' }}>
                {/* Top row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  {/* Symbol + Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: `linear-gradient(135deg, ${motif.colors[0]}, ${motif.colors[1]})`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        border: '1px solid rgba(255,255,255,0.1)',
                        flexShrink: 0,
                      }}
                    >
                      {motif.symbol}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 15,
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          letterSpacing: 0.3,
                          lineHeight: 1.2,
                        }}
                      >
                        {motif.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'var(--text-dim)',
                          fontFamily: 'var(--font-mono)',
                          marginTop: 2,
                        }}
                      >
                        {motif.origin}
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    {motif.unesco && (
                      <span
                        style={{
                          fontSize: 9,
                          fontFamily: 'var(--font-mono)',
                          color: '#4fc3f7',
                          background: 'rgba(79,195,247,0.1)',
                          border: '1px solid rgba(79,195,247,0.25)',
                          padding: '2px 6px',
                          borderRadius: 20,
                          letterSpacing: 1,
                          textTransform: 'uppercase',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        UNESCO
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: 9,
                        fontFamily: 'var(--font-mono)',
                        color:
                          motif.rarity === 'Sangat Langka'
                            ? '#ef5350'
                            : motif.rarity === 'Langka'
                            ? '#ff9800'
                            : motif.rarity === 'Terkenal'
                            ? '#42a5f5'
                            : '#66bb6a',
                        background:
                          motif.rarity === 'Sangat Langka'
                            ? 'rgba(239,83,80,0.1)'
                            : motif.rarity === 'Langka'
                            ? 'rgba(255,152,0,0.1)'
                            : motif.rarity === 'Terkenal'
                            ? 'rgba(66,165,245,0.1)'
                            : 'rgba(102,187,106,0.1)',
                        border: '1px solid currentColor',
                        padding: '2px 6px',
                        borderRadius: 20,
                        letterSpacing: 0.5,
                        whiteSpace: 'nowrap',
                        opacity: 0.7,
                      }}
                    >
                      {motif.rarity}
                    </span>
                  </div>
                </div>

                {/* Philosophy excerpt */}
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginBottom: 12,
                    fontStyle: 'italic',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  "{motif.philosophyShort}"
                </p>

                {/* Color swatches */}
                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  {motif.colors.slice(0, 4).map((c, i) => (
                    <div
                      key={i}
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: 4,
                        background: c,
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: isHovered ? 'var(--gold)' : 'var(--text-dim)',
                      transition: 'color 0.3s',
                      letterSpacing: 1,
                    }}
                  >
                    {isSelected ? '⟳ Memuat...' : 'SCAN →'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '12px 24px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--gold)',
            animation: 'pulse 2s infinite',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--text-dim)',
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          {BATIK_MOTIFS.length} Motif Tersedia
        </span>
      </div>
    </div>
  );
}
