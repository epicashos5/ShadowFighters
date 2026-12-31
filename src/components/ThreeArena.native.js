import React from 'react';
import { Canvas } from '@react-three/fiber/native';
import { ArenaSceneContent } from './ArenaSceneContent';

export default function ThreeArena() {
  return (
    <Canvas
      style={{ width: '100%', height: 300 }}
      camera={{ position: [0, 3.6, 8.7], fov: 42 }}
      gl={{ antialias: true }}
      dpr={[1, 1.5]}
    >
      <ArenaSceneContent />
    </Canvas>
  );
}
