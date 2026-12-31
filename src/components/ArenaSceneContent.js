import React, { useRef } from 'react';
import { useArenaFrame } from './useArenaFrame';

function Fighter({ position, rotation = [0, 0, 0], primary, glow, enemy = false, action = 'idle', playerOffset = 0 }) {
  const root = useRef(null);
  const torso = useRef(null);
  const head = useRef(null);
  const leftArm = useRef(null);
  const rightArm = useRef(null);
  const leftLeg = useRef(null);
  const rightLeg = useRef(null);
  useArenaFrame(root, (g, state) => {
    const t = state.clock.elapsedTime;
    g.position.x = position[0] + (enemy ? 0 : playerOffset);
    g.position.y = action === 'jump' && !enemy ? .28 + Math.abs(Math.sin(t * 5.5)) * .42 : Math.sin(t * 2.2) * 0.035;
    g.rotation.y = rotation[1] + (action === 'attack' && !enemy ? -0.18 : 0) + Math.sin(t * .55) * .025;
    if (torso.current) {
      torso.current.rotation.x = action === 'block' && !enemy ? -.24 : action === 'special' && !enemy ? -.32 : 0;
      torso.current.rotation.z = action === 'attack' && !enemy ? -.22 : 0;
    }
    if (head.current) head.current.rotation.x = action === 'block' && !enemy ? -.12 : Math.sin(t * 1.1) * .025;
    if (leftArm.current) leftArm.current.rotation.x = action === 'block' && !enemy ? -1.8 : action === 'special' && !enemy ? -.9 : action === 'walk' && !enemy ? Math.sin(t * 8) * .55 : Math.sin(t * 1.4) * .045;
    if (rightArm.current) rightArm.current.rotation.x = action === 'attack' && !enemy ? -2.0 : action === 'block' && !enemy ? -1.8 : action === 'special' && !enemy ? -1.4 : action === 'walk' && !enemy ? -Math.sin(t * 8) * .55 : Math.sin(t * 1.4 + 1) * .045;
    if (leftLeg.current) leftLeg.current.rotation.x = action === 'attack' && !enemy ? -.55 : action === 'walk' && !enemy ? Math.sin(t * 8) * .65 : 0;
    if (rightLeg.current) rightLeg.current.rotation.x = action === 'attack' && !enemy ? .35 : action === 'walk' && !enemy ? -Math.sin(t * 8) * .65 : 0;
  });
  const armor = <meshStandardMaterial color={primary} metalness={.82} roughness={.22} emissive={glow} emissiveIntensity={.22} />;
  return <group ref={root} position={position} rotation={rotation} scale={enemy ? 1.06 : 1}>
    <group ref={torso}>
      <mesh position={[0,1.3,0]} castShadow><capsuleGeometry args={[.34,.76,8,20]}/>{armor}</mesh>
      <mesh position={[0,1.48,.25]} castShadow><boxGeometry args={[.65,.36,.16]}/><meshStandardMaterial color={enemy?'#241323':'#193f62'} metalness={.9} roughness={.2}/></mesh>
      <mesh position={[0,1.03,.22]}><boxGeometry args={[.52,.18,.12]}/><meshStandardMaterial color="#d7b66c" metalness={.85}/></mesh>
      <mesh position={[0,2.05,0]}><sphereGeometry args={[.31,32,24]}/><meshStandardMaterial color={enemy?'#17101f':'#a9c6d7'} metalness={.65} roughness={.2}/></mesh>
      <mesh position={[0,2.06,.27]}><boxGeometry args={[.29,.055,.035]}/><meshBasicMaterial color={glow}/></mesh>
      <mesh position={[0,1.82,.02]}><boxGeometry args={[.43,.1,.38]}/><meshStandardMaterial color={primary} metalness={.85}/></mesh>
      {enemy ? [-1,1].map(v=><mesh key={v} position={[v*.2,2.29,0]} rotation={[0,0,-v*.38]}><coneGeometry args={[.12,.46,12]}/><meshStandardMaterial color="#26142f" emissive={glow} emissiveIntensity={.5}/></mesh>) :
      <mesh position={[0,2.34,-.02]} rotation={[0,0,Math.PI]}><coneGeometry args={[.13,.42,8]}/><meshStandardMaterial color="#d4b15e" metalness={.8}/></mesh>}
      <mesh position={[-.22,.88,0]}><boxGeometry args={[.2,.18,.42]}/><meshStandardMaterial color="#111827" metalness={.75}/></mesh>
      <mesh position={[.22,.88,0]}><boxGeometry args={[.2,.18,.42]}/><meshStandardMaterial color="#111827" metalness={.75}/></mesh>
    </group>
    <group ref={leftArm} position={[-.48,1.65,0]}><mesh position={[0,-.32,0]} rotation={[0,0,-.12]} castShadow><capsuleGeometry args={[.14,.58,6,12]}/>{armor}</mesh><mesh position={[-.02,-.68,.04]}><sphereGeometry args={[.16,16,12]}/><meshStandardMaterial color="#b8c6d5" metalness={.85}/></mesh></group>
    <group ref={rightArm} position={[.48,1.65,0]}><mesh position={[0,-.32,0]} rotation={[0,0,.12]} castShadow><capsuleGeometry args={[.14,.58,6,12]}/>{armor}</mesh><mesh position={[.02,-.68,.04]}><sphereGeometry args={[.16,16,12]}/><meshStandardMaterial color="#b8c6d5" metalness={.85}/></mesh></group>
    <group ref={leftLeg} position={[-.2,.82,0]}><mesh position={[0,-.36,0]} castShadow><capsuleGeometry args={[.16,.55,6,12]}/>{armor}</mesh><mesh position={[0,-.68,.13]}><boxGeometry args={[.3,.16,.55]}/><meshStandardMaterial color="#101827" metalness={.8}/></mesh></group>
    <group ref={rightLeg} position={[.2,.82,0]}><mesh position={[0,-.36,0]} castShadow><capsuleGeometry args={[.16,.55,6,12]}/>{armor}</mesh><mesh position={[0,-.68,.13]}><boxGeometry args={[.3,.16,.55]}/><meshStandardMaterial color="#101827" metalness={.8}/></mesh></group>
    <mesh position={[0,.12,0]}><cylinderGeometry args={[.48,.55,.16,32]}/><meshStandardMaterial color="#111827" metalness={.85} emissive={glow} emissiveIntensity={.2}/></mesh>
    <pointLight position={[0,1.2,.6]} color={glow} intensity={enemy?1.4:1.1} distance={2.6}/>
  </group>;
}

function Pillar({position}) { return <group position={position}><mesh position={[0,1.1,0]} castShadow><cylinderGeometry args={[.18,.28,2.2,8]}/><meshStandardMaterial color="#202a40" metalness={.8} roughness={.3}/></mesh><mesh position={[0,2.25,0]}><octahedronGeometry args={[.22]}/><meshStandardMaterial color="#e23e68" emissive="#e23e68" emissiveIntensity={1.6}/></mesh></group>; }

export function ArenaSceneContent({action='idle',playerOffset=0}) {
 return <>
  <color attach="background" args={['#070912']}/><fog attach="fog" args={['#070912',11,25]}/>
  <ambientLight intensity={.48}/><hemisphereLight args={['#8aa9d8','#120c1d',1.1]}/>
  <directionalLight position={[4,9,5]} intensity={2.6} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
  <pointLight position={[-4,4,2]} color="#28c8ff" intensity={55} distance={14}/><pointLight position={[4,4,-1]} color="#f02c62" intensity={60} distance={14}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.1,0]} receiveShadow><circleGeometry args={[7,96]}/><meshStandardMaterial color="#11182b" metalness={.72} roughness={.34}/></mesh>
  {[2.8,3.7,4.8].map((r,i)=><mesh key={r} rotation={[-Math.PI/2,0,0]} position={[0,-.035+i*.006,0]}><ringGeometry args={[r,r+.025,96]}/><meshBasicMaterial color={i===1?'#e43c68':'#36c9ed'} transparent opacity={.8}/></mesh>)}
  {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <Pillar key={i} position={[Math.cos(a)*5.1,0,Math.sin(a)*5.1]}/>;})}
  <mesh position={[0,4.4,-5.5]}><torusGeometry args={[2.2,.055,12,80]}/><meshBasicMaterial color="#6c2b70" transparent opacity={.6}/></mesh>
  <mesh position={[0,4.4,-5.55]}><torusGeometry args={[1.65,.025,8,80]}/><meshBasicMaterial color="#2e9dc7" transparent opacity={.7}/></mesh>
  <Fighter position={[-1.7,0,.5]} primary="#226b9a" glow="#32d9ff" action={action} playerOffset={playerOffset}/>
  <Fighter position={[1.7,0,-.5]} rotation={[0,Math.PI,0]} primary="#38213f" glow="#ff315f" enemy/>
  <mesh position={[0,.02,-3.5]}><torusGeometry args={[1.2,.045,12,64]}/><meshBasicMaterial color="#6e274f"/></mesh>
 </>;
}
