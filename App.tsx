
import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import Scene from './components/Scene';
import UIOverlay from './components/UIOverlay';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate initial asset loading
    const timer = setTimeout(() => setIsReady(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) return <LoadingScreen />;

  return (
    <div className="w-full h-screen relative bg-black">
      <Canvas
        shadows
        // Cap DPR to 1.5 to ensure performance on 4K/Retina displays
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 15], fov: 45 }}
        gl={{ 
          antialias: false, // Disable MSAA as we use post-processing
          stencil: false, 
          depth: true,
          powerPreference: "high-performance",
          alpha: false
        }}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={2} damping={0.1}>
            <Scene />
            <Scroll html>
              <UIOverlay />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default App;