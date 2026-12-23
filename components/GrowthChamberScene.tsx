'use client';
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';

export interface Cabinet { id: string; name: string; }
export interface JarItem {
  id: string; cabinetId: string; shelf: number; slot: number;
  label: string; plant: string; mediaLabel: string; mediaColor: string;
  status: string; date: string; subculture: string; notes: string;
}

interface Props {
  cabinets: Cabinet[];
  jars: JarItem[];
  selectedJarId: string | null;
  onSelectJar: (id: string) => void;
  growLights: boolean;
}

const SHELF_Y = [0.38, 1.02, 1.66, 2.30];

export default function GrowthChamberScene({ cabinets, jars, selectedJarId, onSelectJar, growLights }: Props) {
  const spacing = 2.35;
  const startX = -((cabinets.length - 1) * spacing) / 2;

  return (
    <Canvas shadows camera={{ position: [0, 2.7, 6.8], fov: 45 }}>
      <color attach="background" args={['#070b14']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 9, 6]} intensity={1.1} castShadow />
      <gridHelper args={[30, 30, '#1e293b', '#111c30']} />

      {cabinets.map((cab, idx) => {
        const cx = startX + idx * spacing;
        const cabJars = jars.filter(j => j.cabinetId === cab.id);
        return (
          <group key={cab.id} position={[cx, 0, 0]}>
            {/* 4 Vertical Posts */}
            {[[-0.97, -0.42], [0.97, -0.42], [-0.97, 0.42], [0.97, 0.42]].map(([px, pz], i) => (
              <mesh key={i} position={[px, 1.46, pz]} castShadow>
                <boxGeometry args={[0.055, 2.92, 0.055]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
              </mesh>
            ))}

            {/* 4 Shelves + Grow LED Strips */}
            {SHELF_Y.map((sy, sIdx) => (
              <group key={sIdx}>
                <mesh position={[0, sy, 0]} receiveShadow>
                  <boxGeometry args={[1.95, 0.04, 0.85]} />
                  <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.35} />
                </mesh>
                {growLights && (
                  <pointLight position={[0, sy + 0.55, 0]} color="#e879f9" intensity={0.6} distance={1.8} />
                )}
              </group>
            ))}

            <Text position={[0, 3.15, 0]} fontSize={0.14} color="#34d399">{cab.name}</Text>

            {/* Culture Jars */}
            {cabJars.map((jar) => {
              const sy = SHELF_Y[Math.max(0, Math.min(3, jar.shelf - 1))] + 0.02;
              const col = jar.slot % 3;
              const row = Math.floor(jar.slot / 3) % 2;
              const jx = (col - 1) * 0.56;
              const jz = row === 0 ? 0.17 : -0.18;
              const isSelected = jar.id === selectedJarId;

              return (
                <group
                  key={jar.id}
                  position={[jx, sy, jz]}
                  onClick={(e) => { e.stopPropagation(); onSelectJar(jar.id); }}
                >
                  {/* Agar Medium */}
                  <mesh position={[0, 0.045, 0]}>
                    <cylinderGeometry args={[0.118, 0.118, 0.085, 24]} />
                    <meshStandardMaterial color={jar.mediaColor || '#38bdf8'} transparent opacity={0.85} />
                  </mesh>
                  {/* Plant Explant */}
                  <mesh position={[0, 0.14, 0]}>
                    <coneGeometry args={[0.045, 0.13, 6]} />
                    <meshStandardMaterial color="#22c55e" />
                  </mesh>
                  {/* Glass Jar */}
                  <mesh position={[0, 0.15, 0]}>
                    <cylinderGeometry args={[0.13, 0.13, 0.30, 28]} />
                    <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.35} roughness={0.08} />
                  </mesh>
                  {/* Lid */}
                  <mesh position={[0, 0.31, 0]}>
                    <cylinderGeometry args={[0.136, 0.136, 0.045, 28]} />
                    <meshStandardMaterial color={isSelected ? '#10b981' : '#0284c7'} />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}

      <OrbitControls makeDefault target={[0, 1.35, 0]} maxPolarAngle={Math.PI / 2 - 0.03} />
    </Canvas>
  );
}
