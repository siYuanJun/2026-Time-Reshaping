
import React from 'react';
import { Cloud, Clouds } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS } from '../constants';

const VisionClouds: React.FC = () => {
  return (
    <group position={[0, -25, -60]}>
      <Clouds material={THREE.MeshBasicMaterial}>
        <Cloud 
          segments={15} // Reduced from 40 for performance
          bounds={[30, 15, 30]} 
          volume={20} 
          color={COLORS.RUBY_RED} 
          opacity={0.08} 
        />
        <Cloud 
          segments={10} // Reduced from 40 for performance
          bounds={[40, 20, 40]} 
          volume={30} 
          color="#1a001a" 
          opacity={0.03} 
        />
      </Clouds>
      
      {/* Central Vision Core */}
      <mesh position={[0, 0, -5]}>
        <sphereGeometry args={[4, 16, 16]} />
        <meshStandardMaterial 
          emissive={COLORS.RUBY_RED} 
          emissiveIntensity={1.5} 
          color="black" 
          transparent 
          opacity={0.3} 
        />
      </mesh>
    </group>
  );
};

export default VisionClouds;