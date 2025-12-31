
import React, { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../constants';

const FireworksSystem: React.FC = () => {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const [active, setActive] = useState(false);
  
  // Reduced counts for smoother performance
  const fireworkCount = 4; 
  const particlesPerFirework = 30;
  const totalParticles = fireworkCount * particlesPerFirework;

  const fireworkData = useMemo(() => {
    return Array.from({ length: fireworkCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20,
        (Math.random() - 1) * 20
      ),
      startTime: Math.random() * 5,
      velocity: Array.from({ length: particlesPerFirework }, () => 
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.15,
          (Math.random() - 0.5) * 0.15,
          (Math.random() - 0.5) * 0.15
        )
      )
    }));
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const handleTrigger = () => {
      setActive(true);
      setTimeout(() => setActive(false), 10000);
    };
    window.addEventListener('triggerNewYear', handleTrigger);
    return () => window.removeEventListener('triggerNewYear', handleTrigger);
  }, []);

  useFrame((state) => {
    if (!instancedRef.current || !active) {
      if (instancedRef.current) {
        instancedRef.current.visible = false;
      }
      return;
    }
    
    instancedRef.current.visible = true;
    const time = state.clock.elapsedTime;

    fireworkData.forEach((fw, i) => {
      const fwTime = (time + fw.startTime) % 5; 
      const isExploding = fwTime > 0.4;
      
      for (let j = 0; j < particlesPerFirework; j++) {
        const idx = i * particlesPerFirework + j;
        
        if (isExploding) {
          const t = fwTime - 0.4;
          const pos = fw.position.clone();
          const vel = fw.velocity[j].clone().multiplyScalar(t * 30);
          
          vel.y -= 0.5 * 9.8 * t * t * 0.05; 
          pos.add(vel);
          
          dummy.position.copy(pos);
          const scale = Math.max(0, 0.15 * (1 - t / 4));
          dummy.scale.set(scale, scale, scale);
        } else {
          dummy.scale.set(0, 0, 0);
        }
        
        dummy.updateMatrix();
        instancedRef.current!.setMatrixAt(idx, dummy.matrix);
      }
    });

    instancedRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh 
      ref={instancedRef} 
      // Plane is faster than Box
      args={[new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ color: COLORS.GOLDEN_SPARK, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), totalParticles]}>
    </instancedMesh>
  );
};

export default FireworksSystem;