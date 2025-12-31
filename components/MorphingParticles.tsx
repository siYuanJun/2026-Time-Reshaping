
import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree, extend } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { COLORS } from '../constants';

extend({ ShaderMaterial: THREE.ShaderMaterial });

const vertexShader = `
  uniform float uTime;
  uniform float uTransition;
  uniform vec3 uMouse;
  attribute vec3 aTarget;
  attribute float aSize;
  attribute float aDelay;
  varying vec3 vPosition;

  void main() {
    float progress = clamp(uTransition * 1.8 - aDelay * 0.8, 0.0, 1.0);
    vec3 mixedPos = mix(position, aTarget, progress);
    
    // Simpler explosion
    float explode = sin(progress * 3.14159) * 4.0;
    mixedPos += normalize(mixedPos + vec3(0.01)) * explode;

    // Fast mouse check
    float dist = distance(mixedPos, uMouse);
    if (dist < 4.0) {
      mixedPos += normalize(uMouse - mixedPos) * (4.0 - dist) * 0.4;
    }

    vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
    gl_PointSize = aSize * (800.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vPosition = mixedPos;
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uTime;
  varying vec3 vPosition;

  void main() {
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;
    
    // Faster shading
    float pulse = 0.8 + 0.2 * sin(uTime * 2.0 + vPosition.x * 0.5);
    float alpha = (1.0 - r * 2.0) * pulse;
    
    gl_FragColor = vec4(uColor + vec3(0.2, 0.0, 0.1) * sin(uTime + vPosition.y), alpha * 0.9);
  }
`;

const MorphingParticles: React.FC<{ rubyColor: THREE.Color }> = ({ rubyColor }) => {
  const meshRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { mouse, viewport } = useThree();

  const particleCount = 1000; // Further reduced to 1000 for top speed
  
  const points = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const target = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const delays = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3.5 + Math.random() * 0.5;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.2;

      const r2 = 4.0 + Math.random() * 2.0;
      target[i * 3] = r2 * Math.sin(phi) * Math.cos(theta) * 2.2;
      target[i * 3 + 1] = r2 * Math.sin(phi) * Math.sin(theta) * 0.6;
      target[i * 3 + 2] = r2 * Math.cos(phi) * 0.1;

      sizes[i] = Math.random() * 0.4 + 0.3; // Even larger to compensate for lower count
      delays[i] = Math.random();
    }

    return { pos, target, sizes, delays };
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTransition: { value: 0 },
    uColor: { value: rubyColor },
    uMouse: { value: new THREE.Vector3() }
  }), [rubyColor]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.set(
        (mouse.x * viewport.width) / 2,
        (mouse.y * viewport.height) / 2,
        0
      );
    }
    if (meshRef.current) {
        meshRef.current.rotation.y += 0.0008;
    }
  });

  useEffect(() => {
    const handleTrigger = () => {
      if (materialRef.current) {
        gsap.to(materialRef.current.uniforms.uTransition, {
          value: 1,
          duration: 2.5,
          ease: "power2.out"
        });
      }
    };
    window.addEventListener('triggerNewYear', handleTrigger);
    return () => window.removeEventListener('triggerNewYear', handleTrigger);
  }, []);

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={points.pos} count={particleCount} itemSize={3} />
        <bufferAttribute attach="attributes-aTarget" array={points.target} count={particleCount} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" array={points.sizes} count={particleCount} itemSize={1} />
        <bufferAttribute attach="attributes-aDelay" array={points.delays} count={particleCount} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial 
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default MorphingParticles;