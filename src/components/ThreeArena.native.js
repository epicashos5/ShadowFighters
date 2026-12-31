import React from 'react';
import { Canvas } from '@react-three/fiber/native';
import { ArenaSceneContent } from './ArenaSceneContent';
export default function ThreeArena({action='idle',playerOffset=0}) {
 return <Canvas shadows style={{width:'100%',height:360}} camera={{position:[0,3.8,9.2],fov:40}} gl={{antialias:true}} dpr={[1,1.5]}>
  <ArenaSceneContent action={action} playerOffset={playerOffset}/>
 </Canvas>;
}
