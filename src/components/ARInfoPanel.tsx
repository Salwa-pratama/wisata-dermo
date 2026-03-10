'use client';

import { useState, useEffect } from 'react';
import { BatikMotif } from '@/data/batikMotifs';

interface ARInfoPanelProps {
  motif: BatikMotif;
  isVisible: boolean;
}

export default function ARInfoPanel({ motif, isVisible }: ARInfoPanelProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'filosofi' | 'penggunaan'>('info');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const t = setTimeout(() => setMounted(true), 50);
      return () => clearTimeout(t);
    } else {
      setMounted(false);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  const tabs = [
    { id: 'info' as const, label: 'Info' },
    { id: 'filosofi' as const, label: 'Filosofi' },
    { id: 'penggunaan' as const, label: 'Penggunaan' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 30,
        transform: mounted ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1)',
      }}
    >
      {/* Gradient fade */}
      <div
        style={{
          height: 60,
          background: `linear-gradient(to bottom, transparent, rgba(5,4,10,0.95))`,
          pointerEvents: 'none',
        }}
      />

      {/* Panel */}
      <div
        style={{
          background: 'var(--bg-overlay)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border-medium)',
          borderRadius: '20px 20px 0 0',
          overflow: 'hidden',
        }}
      >
        {/* Accent bar */}
        <div
          style={{
            height: 2,
            background: `linear-gradient(90deg, ${motif.colors[0]}, ${motif.colors[1]}, ${motif.colors[2] || motif.accentColor})`,
          }}
        />

        {/* Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
          <div
            style={{
              width: 40,
              height: 4,
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 2,
            }}
          />
        </div>

        {/* Detection badge */}
        <div style={{ padding: '10px 20px 0' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(0,184,122,0.1)',
              border: '1px solid rgba(0,184,122,0.3)',
              borderRadius: 20,
              padding: '4px 12px',
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--emerald)',
                animation: 'pulse 1.5s ease infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--emerald)',
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              Motif Terdeteksi
            </span>
          </div>
        </div>

        {/* Title block */}
        <div style={{ padding: '10px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: 0.3,
                  lineHeight: 1.2,
                  margin: 0,
                }}
              >
                {motif.name}
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--gold)',
                  marginTop: 4,
                  letterSpacing: 1,
                }}
              >
                {motif.nameLocal}
              </p>
            </div>

            {/* Rarity badge */}
            <div
              style={{
                textAlign: 'right',
                flexShrink: 0,
                marginLeft: 12,
              }}
            >
              {motif.unesco && (
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    color: '#4fc3f7',
                    background: 'rgba(79,195,247,0.1)',
                    border: '1px solid rgba(79,195,247,0.3)',
                    borderRadius: 20,
                    padding: '2px 8px',
                    marginBottom: 4,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  🌍 UNESCO
                </div>
              )}
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color:
                    motif.rarity === 'Sangat Langka'
                      ? '#ef5350'
                      : motif.rarity === 'Langka'
                      ? '#ffa726'
                      : motif.rarity === 'Terkenal'
                      ? '#42a5f5'
                      : '#66bb6a',
                  padding: '2px 8px',
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.05)',
                  letterSpacing: 1,
                }}
              >
                {motif.rarity}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            padding: '12px 20px 0',
            gap: 4,
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? 'rgba(201,168,76,0.1)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--gold)' : '2px solid transparent',
                color: activeTab === tab.id ? 'var(--gold)' : 'var(--text-dim)',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                padding: '6px 14px 10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                borderRadius: '6px 6px 0 0',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          style={{
            padding: '16px 20px 24px',
            maxHeight: '30vh',
            overflowY: 'auto',
          }}
        >
          {activeTab === 'info' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                animation: 'fadeIn 0.3s ease both',
              }}
            >
              {[
                { icon: '📍', label: 'Asal Daerah', value: motif.origin },
                { icon: '🗺️', label: 'Provinsi', value: motif.province },
                { icon: '📅', label: 'Ditemukan', value: motif.discovered },
                { icon: '👑', label: 'Dinasti', value: motif.dynasty },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 10,
                    padding: '10px 12px',
                    animation: `fadeIn 0.3s ease ${i * 0.05}s both`,
                  }}
                >
                  <div style={{ fontSize: 16, marginBottom: 4 }}>{item.icon}</div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      color: 'var(--text-dim)',
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                      marginBottom: 3,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 13,
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}

              {/* Color palette */}
              <div
                style={{
                  gridColumn: '1 / -1',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 10,
                  padding: '10px 12px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    color: 'var(--text-dim)',
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  🎨 Palet Warna
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {motif.colors.map((c, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 32,
                        borderRadius: 6,
                        background: c,
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Fun fact */}
              <div
                style={{
                  gridColumn: '1 / -1',
                  background: 'rgba(201,168,76,0.05)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  borderRadius: 10,
                  padding: '10px 12px',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      color: 'var(--gold)',
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    Fakta Menarik
                  </div>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 13,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {motif.funFact}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'filosofi' && (
            <div style={{ animation: 'fadeIn 0.3s ease both' }}>
              <div
                style={{
                  textAlign: 'center',
                  marginBottom: 16,
                  padding: '0 8px',
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 8 }}>🌺</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 16,
                    color: 'var(--gold)',
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    marginBottom: 12,
                  }}
                >
                  Makna Filosofis
                </h3>
              </div>
              <div
                style={{
                  background: 'rgba(201,168,76,0.04)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  borderRadius: 12,
                  padding: '16px 18px',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 15,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    margin: 0,
                    fontStyle: 'italic',
                  }}
                >
                  {motif.philosophy}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'penggunaan' && (
            <div style={{ animation: 'fadeIn 0.3s ease both' }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                  marginBottom: 14,
                  lineHeight: 1.6,
                }}
              >
                {motif.usage}
              </p>
              {motif.usageList.map((use, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 10,
                    marginBottom: 8,
                    animation: `slideRight 0.3s ease ${i * 0.08}s both`,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: motif.accentColor,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 14,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {use}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
