
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { 
  Environment, 
  Float, 
  useScroll 
} from '@react-three/drei';
import { 
  EffectComposer, 
  Bloom, 
  Noise, 
  Vignette, 
  ChromaticAberration
} from '@react-three/postprocessing';
import * as THREE from 'three';
import MorphingParticles from './MorphingParticles';
import FireworksSystem from './FireworksSystem';
import VisionClouds from './VisionClouds';
import { COLORS } from '../constants';

const Scene: React.FC = () => {
  const scroll = useScroll();
  const cameraGroupRef = useRef<THREE.Group>(null);
  
  const rubyColor = new THREE.Color(COLORS.RUBY_RED);

  useFrame((state) => {
    const offset = scroll.offset;
    
    // Smoothly fly camera through the scene on scroll
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 15 - offset * 40, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, offset * 5, 0.08);
    
    // Gentle mouse-follow parallax
    if (cameraGroupRef.current) {
      cameraGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        cameraGroupRef.current.rotation.y,
        (state.mouse.x * Math.PI) / 40,
        0.05
      );
      cameraGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        cameraGroupRef.current.rotation.x,
        (-state.mouse.y * Math.PI) / 40,
        0.05
      );
    }
  });

  return (
    <>
      <color attach="background" args={['#020202']} />
      <fog attach="fog" args={['#020202', 10, 50]} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.0} color={rubyColor} />

      <group ref={cameraGroupRef}>
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
          <MorphingParticles rubyColor={rubyColor} />
        </Float>

        <FireworksSystem />
        <VisionClouds />
      </group>

      <Environment preset="night" />

      {/* Changed disableNormalPass to enableNormalPass={false} to fix TypeScript error reported in Scene.tsx:69 */}
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom 
          intensity={1.0} 
          luminanceThreshold={0.2} 
          mipmapBlur 
        />
        <ChromaticAberration 
          offset={new THREE.Vector2(0.001, 0.001)} 
        />
        <Noise opacity={0.02} />
        <Vignette eskil={false} offset={0.3} darkness={0.8} />
      </EffectComposer>
    </>
  );
};

export default Scene;
