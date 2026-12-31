import React, { useRef } from 'react';
import { useArenaFrame } from './useArenaFrame';

function Fighter({ position, rotation = [0, 0, 0], primary, glow, enemy = false }) {
  const modelRef = useRef(null);
  useArenaFrame(modelRef, (model, state) => {
    const t = state.clock.elapsedTime;
    model.position.y = Math.sin(t * 2.1 + position[0]) * 0.045;
    model.rotation.y = rotation[1] + Math.sin(t * 0.65 + position[0]) * 0.055;
  });
  return (
    <group ref={modelRef} position={position} rotation={rotation} scale={enemy ? 0.94 : 1}>
      <mesh position={[0, 1.28, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.78, 5, 10]} />
        <meshStandardMaterial color={primary} metalness={0.72} roughness={0.28} emissive={glow} emissiveIntensity={0.34} />
      </mesh>
      <mesh position={[0, 2.03, 0]} castShadow>
        <sphereGeometry args={[0.31, 24, 20]} />
        <meshStandardMaterial color={enemy ? '#17101f' : '#b9c9d9'} metalness={0.82} roughness={0.2} emissive={glow} emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[0, 2.04, 0.27]}>
        <boxGeometry args={[0.28, 0.055, 0.035]} />
        <meshBasicMaterial color={glow} />
      </mesh>
      <mesh position={[-0.48, 1.48, 0]} rotation={[0, 0, -0.28]} castShadow>
        <capsuleGeometry args={[0.13, 0.63, 4, 8]} />
        <meshStandardMaterial color={primary} metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0.48, 1.48, 0]} rotation={[0, 0, 0.28]} castShadow>
        <capsuleGeometry args={[0.13, 0.63, 4, 8]} />
        <meshStandardMaterial color={primary} metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[-0.2, 0.52, 0]} rotation={[0, 0, -0.08]} castShadow>
        <capsuleGeometry args={[0.15, 0.58, 4, 8]} />
        <meshStandardMaterial color={primary} metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0.2, 0.52, 0]} rotation={[0, 0, 0.08]} castShadow>
        <capsuleGeometry args={[0.15, 0.58, 4, 8]} />
        <meshStandardMaterial color={primary} metalness={0.65} roughness={0.3} />
      </mesh>
      {enemy && [-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.2, 2.28, 0]} rotation={[0, 0, side * -0.35]}>
          <coneGeometry args={[0.11, 0.42, 8]} />
          <meshStandardMaterial color="#26142f" metalness={0.55} roughness={0.3} emissive={glow} emissiveIntensity={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.48, 0.58, 0.18, 24]} />
        <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.25} emissive={glow} emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

export function ArenaSceneContent() {
  return (
    <>
      <color attach="background" args={['#080b16']} />
      <fog attach="fog" args={['#080b16', 10, 23]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 8, 5]} intensity={2.1} castShadow />
      <pointLight position={[-4, 3, 1]} color="#28c8ff" intensity={38} distance={12} />
      <pointLight position={[4, 3, -1]} color="#e53968" intensity={38} distance={12} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#10182b" metalness={0.68} roughness={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, 0]}>
        <ringGeometry args={[3.1, 3.18, 64]} />
        <meshBasicMaterial color="#36c9ed" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, 0]}>
        <ringGeometry args={[4.2, 4.24, 64]} />
        <meshBasicMaterial color="#a42c58" />
      </mesh>
      <Fighter position={[-1.65, 0, 0.35]} primary="#226b9a" glow="#32d9ff" />
      <Fighter position={[1.65, 0, -0.35]} rotation={[0, Math.PI, 0]} primary="#38213f" glow="#ff315f" enemy />
      <mesh position={[0, 0.02, -3.6]}>
        <torusGeometry args={[1.25, 0.055, 12, 64]} />
        <meshBasicMaterial color="#6e274f" />
      </mesh>
    </>
  );
}
