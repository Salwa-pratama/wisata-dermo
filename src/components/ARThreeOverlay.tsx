'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Sparkles, Ring, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { BatikMotif } from '@/data/batikMotifs';

// ── Animated DNA helix / batik strand ──────────────────────
function BatikStrand({ color, radius = 1.2, speed = 0.4, offset = 0 }: {
  color: string; radius?: number; speed?: number; offset?: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * speed + offset;
  });

  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 4;
      pts.push(new THREE.Vector3(
        Math.cos(a) * radius,
        (i / 24) * 4 - 2,
        Math.sin(a) * radius
      ));
    }
    return pts;
  }, [radius]);

  return (
    <group ref={ref}>
      {points.map((pt, i) => (
        <mesh key={i} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.04, 6, 6]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.6 + (i % 3) * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// ── Floating info text card ──────────────────────────────
function InfoCard3D({ text, subtext, position, color }: {
  text: string;
  subtext: string;
  position: [number, number, number];
  color: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.8 + position[0]) * 0.1;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Card background */}
      <mesh>
        <planeGeometry args={[1.4, 0.5]} />
        <meshStandardMaterial color="#050408" transparent opacity={0.85} />
      </mesh>
      {/* Border frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(1.4, 0.5)]} />
        <lineBasicMaterial color={color} transparent opacity={0.6} />
      </lineSegments>
      {/* Text */}
      <Text
        position={[0, 0.08, 0.01]}
        fontSize={0.1}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/JetBrainsMono-Regular.ttf"
        maxWidth={1.3}
      >
        {text}
      </Text>
      <Text
        position={[0, -0.1, 0.01]}
        fontSize={0.075}
        color="rgba(255,255,255,0.6)"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.3}
      >
        {subtext}
      </Text>
      {/* Corner dots */}
      {[[-0.65, 0.22], [0.65, 0.22], [-0.65, -0.22], [0.65, -0.22]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.02]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  );
}

// ── Orbit ring decorator ───────────────────────────────────
function OrbitRing({ color, radius, speed, tilt = 0 }: {
  color: string; radius: number; speed: number; tilt?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * speed;
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.01, 8, 80]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

// ── Main central batik symbol ──────────────────────────────
function CentralSymbol({ symbol, color }: { symbol: string; color: string }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={ref}>
        {/* Glow sphere */}
        <mesh>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.15}
          />
        </mesh>
        {/* Symbol */}
        <Text
          position={[0, 0, 0.4]}
          fontSize={0.45}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {symbol}
        </Text>
      </group>
    </Float>
  );
}

// ── 3D Scene ──────────────────────────────────────────────
function Scene({ motif }: { motif: BatikMotif }) {
  const [c0, c1, c2] = motif.colors;

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 2]} intensity={1.5} color={motif.accentColor} />
      <pointLight position={[-2, -1, 1]} intensity={0.8} color={c1 || c0} />

      {/* Sparkles */}
      <Sparkles
        count={60}
        scale={5}
        size={1.5}
        speed={0.4}
        color={motif.accentColor}
        opacity={0.6}
      />

      {/* Orbit rings */}
      <OrbitRing color={c0} radius={1.8} speed={0.3} tilt={Math.PI / 4} />
      <OrbitRing color={motif.accentColor} radius={2.2} speed={-0.2} tilt={-Math.PI / 5} />
      <OrbitRing color={c1 || c0} radius={1.5} speed={0.5} tilt={Math.PI / 8} />

      {/* Batik strands */}
      <BatikStrand color={motif.accentColor} radius={1.0} speed={0.35} offset={0} />
      <BatikStrand color={c0} radius={1.0} speed={-0.25} offset={Math.PI} />

      {/* Center symbol */}
      <CentralSymbol symbol={motif.symbol} color={motif.accentColor} />

      {/* Info cards */}
      <InfoCard3D
        text={motif.name}
        subtext={motif.origin}
        position={[0, 1.6, 0]}
        color={motif.accentColor}
      />
      <InfoCard3D
        text={motif.discovered}
        subtext={motif.dynasty}
        position={[0, -1.8, 0]}
        color={c1 || motif.accentColor}
      />
    </>
  );
}

// ── Exported Component ────────────────────────────────────
interface ARThreeOverlayProps {
  motif: BatikMotif;
  visible: boolean;
}

export default function ARThreeOverlay({ motif, visible }: ARThreeOverlayProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 12,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Scene motif={motif} />
      </Canvas>
    </div>
  );
}
