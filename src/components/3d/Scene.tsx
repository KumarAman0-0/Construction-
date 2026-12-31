import React, { Component, useRef, useState, useEffect, Suspense } from 'react';
import type { ComponentRef, ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Building2 } from 'lucide-react';
import * as THREE from 'three';
import { BuildingModel } from './BuildingModel';

interface SceneProps {
  progress: number;
  stage: number;
  resetSignal: number;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="scene-fallback">
          <Building2 size={36} />
          <h3>Interactive 3D view unavailable</h3>
          <p>Your browser or device could not initialize WebGL. Use the phase tabs to explore each stage.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const CAMERA_WAYPOINTS = [
  { pos: new THREE.Vector3(12.5, 4.8, 13.5), target: new THREE.Vector3(0, 0.4, 0) },
  { pos: new THREE.Vector3(14.5, 7.6, 13.5), target: new THREE.Vector3(0, 3.2, 0) },
  { pos: new THREE.Vector3(16.0, 9.8, 15.2), target: new THREE.Vector3(0, 4.8, 0) },
  { pos: new THREE.Vector3(17.2, 11.4, 15.0), target: new THREE.Vector3(0, 5.8, 0) },
  { pos: new THREE.Vector3(18.5, 10.6, 18.0), target: new THREE.Vector3(0, 5.6, 0) },
];

interface CameraRigProps {
  progress: number;
  resetSignal: number;
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
  userControlledRef: React.MutableRefObject<boolean>;
}

const CameraRig: React.FC<CameraRigProps> = ({
  progress,
  resetSignal,
  controlsRef,
  userControlledRef,
}) => {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const isResettingRef = useRef(false);

  useEffect(() => {
    userControlledRef.current = false;
    isResettingRef.current = true;
  }, [resetSignal, userControlledRef]);

  useFrame((_, delta) => {
    if (userControlledRef.current) return;

    const clampedProgress = Math.min(1, Math.max(0, progress));
    const scaled = clampedProgress * (CAMERA_WAYPOINTS.length - 1);
    const index = Math.floor(scaled);
    const nextIndex = Math.min(index + 1, CAMERA_WAYPOINTS.length - 1);
    const blend = scaled - index;

    desiredPos.current.lerpVectors(
      CAMERA_WAYPOINTS[index].pos,
      CAMERA_WAYPOINTS[nextIndex].pos,
      blend
    );
    desiredTarget.current.lerpVectors(
      CAMERA_WAYPOINTS[index].target,
      CAMERA_WAYPOINTS[nextIndex].target,
      blend
    );

    const alpha = 1 - Math.exp(-3.6 * Math.min(delta, 0.1));
    camera.position.lerp(desiredPos.current, alpha);

    const controls = controlsRef.current;
    if (controls) {
      controls.target.lerp(desiredTarget.current, alpha);
      controls.update();
    } else {
      camera.lookAt(desiredTarget.current);
    }

    if (
      isResettingRef.current &&
      camera.position.distanceTo(desiredPos.current) < 0.08
    ) {
      isResettingRef.current = false;
    }
  });

  return null;
};

export const Scene: React.FC<SceneProps> = ({ progress, stage, resetSignal }) => {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null);
  const userControlledRef = useRef(false);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="scene-fallback">
        <Building2 size={36} />
        <h3>3D rendering paused</h3>
        <p>WebGL context was interrupted on this device.</p>
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        shadows
        camera={{ position: [12.5, 4.8, 13.5], fov: 40, near: 0.1, far: 180 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        <color attach="background" args={['#E6E1D8']} />
        <fog attach="fog" args={['#E6E1D8', 32, 72]} />

        <Suspense fallback={null}>
          {/* Procedural studio HDR environment for crisp architectural glass reflections */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#FFF8F0"
              position={[0, 12, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={18}
            />
            <Lightformer
              form="rect"
              intensity={2.1}
              color="#FFFFFF"
              position={[12, 8, 12]}
              rotation={[0, Math.PI / 4, 0]}
              scale={[14, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              color="#CFE0F0"
              position={[-14, 6, -6]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[18, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={0.7}
              color="#D8CEC0"
              position={[0, -5, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[24, 24, 1]}
            />
          </Environment>

          {/* Architectural Daylight Lighting */}
          <hemisphereLight args={['#F5F8FC', '#C8C0B2', 0.85]} />
          <directionalLight
            position={[18, 26, 14]}
            intensity={2.1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-far={65}
            shadow-camera-left={-16}
            shadow-camera-right={16}
            shadow-camera-top={18}
            shadow-camera-bottom={-14}
            shadow-bias={-0.0002}
            color="#FFF7ED"
          />
          <directionalLight position={[-14, 10, -12]} intensity={0.6} color="#BFD4E8" />

          <CameraRig
            progress={progress}
            resetSignal={resetSignal}
            controlsRef={controlsRef}
            userControlledRef={userControlledRef}
          />

          <BuildingModel
            progress={progress}
            stage={stage}
            userControlledRef={userControlledRef}
          />

          <ContactShadows
            position={[0, -3.48, 0]}
            opacity={0.34}
            scale={36}
            blur={2.2}
            far={12}
            resolution={512}
            color="#262A30"
          />

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.07}
            rotateSpeed={0.55}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2 - 0.06}
            onStart={() => {
              userControlledRef.current = true;
            }}
          />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
};
