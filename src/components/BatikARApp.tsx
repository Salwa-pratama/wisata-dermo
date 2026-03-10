'use client';

import { useState, useCallback } from 'react';
import MotifSelector from './MotifSelector';
import ARCameraView from './ARCameraView';
import { getBatikById, BatikMotif } from '@/data/batikMotifs';

type AppScreen = 'home' | 'ar';

export default function BatikARApp() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [selectedMotif, setSelectedMotif] = useState<BatikMotif | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const handleMotifSelect = useCallback((motifId: string) => {
    const motif = getBatikById(motifId);
    if (!motif) return;
    setTransitioning(true);
    setTimeout(() => {
      setSelectedMotif(motif);
      setScreen('ar');
      setTransitioning(false);
    }, 350);
  }, []);

  const handleBack = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      setScreen('home');
      setSelectedMotif(null);
      setTransitioning(false);
    }, 350);
  }, []);

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        opacity: transitioning ? 0 : 1,
        transition: 'opacity 0.35s ease',
      }}
    >
      {screen === 'home' && <MotifSelector onSelect={handleMotifSelect} />}
      {screen === 'ar' && selectedMotif && (
        <ARCameraView
          motifId={selectedMotif.id}
          targetMotif={selectedMotif}
          onBack={handleBack}
        />
      )}
    </div>
  );
}
