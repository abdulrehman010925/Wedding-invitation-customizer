import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function GlowingRibbon() {
  const ref = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      points.push(
        new THREE.Vector3(
          Math.sin(t * Math.PI * 2) * 1.8,
          (t - 0.5) * 3,
          Math.cos(t * Math.PI * 2) * 0.8
        )
      );
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.15;
      ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <mesh ref={ref}>
      <tubeGeometry args={[curve, 64, 0.03, 8, false]} />
      <meshStandardMaterial
        color="#E8D5C4"
        emissive="#E8D5C4"
        emissiveIntensity={0.6}
        transparent
        opacity={0.7}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

function FloatingRing({
  position,
  scale = 1,
  color = '#9B7B8F',
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.3;
      ref.current.rotation.y = clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusGeometry args={[0.6, 0.025, 16, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
    </Float>
  );
}

function CrystalForm({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.25;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.15) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshPhysicalMaterial
          color="#C8C4CE"
          emissive="#E8D5C4"
          emissiveIntensity={0.2}
          transparent
          opacity={0.45}
          metalness={0.3}
          roughness={0.1}
          transmission={0.6}
          thickness={0.5}
        />
      </mesh>
    </Float>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 2, 2]} intensity={0.8} color="#E8D5C4" />
      <pointLight position={[-2, -1, 1]} intensity={0.4} color="#9B7B8F" />
      <GlowingRibbon />
      <FloatingRing position={[-1.5, 0.5, 0]} scale={0.8} color="#E8D5C4" />
      <FloatingRing position={[1.4, -0.4, -0.5]} scale={1.1} color="#9B7B8F" />
      <CrystalForm position={[0.8, 1, 0.3]} />
      <CrystalForm position={[-0.6, -0.8, 0.2]} />
    </>
  );
}

export function Scene3D({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
