import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BuildingModelProps {
  progress: number;
  stage: number;
  userControlledRef: React.MutableRefObject<boolean>;
}

interface BuildingAssets {
  textures: THREE.CanvasTexture[];
  concrete: THREE.MeshStandardMaterial;
  concreteBase: THREE.MeshStandardMaterial;
  coreShaft: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  mullion: THREE.MeshStandardMaterial;
  parapet: THREE.MeshStandardMaterial;
  craneYellow: THREE.MeshStandardMaterial;
  counterweight: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  terrace: THREE.MeshStandardMaterial;
  plinth: THREE.MeshStandardMaterial;
  road: THREE.MeshStandardMaterial;
  roadMarking: THREE.MeshBasicMaterial;
  fence: THREE.MeshStandardMaterial;
  rebar: THREE.MeshStandardMaterial;
  ground: THREE.MeshStandardMaterial;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#CFCBC3';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle formwork panel lines
    ctx.strokeStyle = 'rgba(70, 74, 80, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }

    // Fine aggregate variation
    for (let i = 0; i < 900; i++) {
      const x = (i * 73) % 256;
      const y = (i * 151) % 256;
      const shade = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(60,64,70,0.08)';
      ctx.fillStyle = shade;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createGroundGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#DFDBD2';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(85, 89, 95, 0.10)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export const BuildingModel: React.FC<BuildingModelProps> = ({ progress, userControlledRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const craneJibRef = useRef<THREE.Group>(null);
  const hookRef = useRef<THREE.Mesh>(null);
  const beaconRef = useRef<THREE.PointLight>(null);

  const [assets, setAssets] = useState<BuildingAssets | null>(null);

  // StrictMode-safe creation & disposal of GPU materials and procedural textures
  useEffect(() => {
    const concreteTex = createConcreteTexture();
    const groundTex = createGroundGridTexture();

    const created: BuildingAssets = {
      textures: [concreteTex, groundTex],
      concrete: new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: '#D3CFC7',
        roughness: 0.88,
        metalness: 0.04,
      }),
      concreteBase: new THREE.MeshStandardMaterial({
        color: '#6C7075',
        roughness: 0.92,
        metalness: 0.05,
      }),
      coreShaft: new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: '#7E8288',
        roughness: 0.85,
        metalness: 0.05,
      }),
      steel: new THREE.MeshStandardMaterial({
        color: '#2A3038',
        metalness: 0.78,
        roughness: 0.34,
      }),
      mullion: new THREE.MeshStandardMaterial({
        color: '#8D95A0',
        metalness: 0.82,
        roughness: 0.28,
      }),
      parapet: new THREE.MeshStandardMaterial({
        color: '#252B33',
        metalness: 0.55,
        roughness: 0.42,
      }),
      craneYellow: new THREE.MeshStandardMaterial({
        color: '#C98A2C',
        metalness: 0.35,
        roughness: 0.48,
      }),
      counterweight: new THREE.MeshStandardMaterial({
        color: '#52575E',
        roughness: 0.9,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#7A9CB6',
        metalness: 0.15,
        roughness: 0.08,
        transparent: true,
        opacity: 0.62,
        reflectivity: 0.92,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
      terrace: new THREE.MeshStandardMaterial({
        color: '#5B7456',
        roughness: 0.95,
      }),
      plinth: new THREE.MeshStandardMaterial({
        color: '#C6C0B6',
        roughness: 0.9,
      }),
      road: new THREE.MeshStandardMaterial({
        color: '#494E55',
        roughness: 0.88,
      }),
      roadMarking: new THREE.MeshBasicMaterial({
        color: '#E5E1D8',
      }),
      fence: new THREE.MeshStandardMaterial({
        color: '#3F4650',
        metalness: 0.65,
        roughness: 0.42,
      }),
      rebar: new THREE.MeshStandardMaterial({
        color: '#6E4F3A',
        metalness: 0.85,
        roughness: 0.38,
      }),
      ground: new THREE.MeshStandardMaterial({
        map: groundTex,
        color: '#E5E0D7',
        roughness: 0.96,
      }),
    };

    setAssets(created);

    return () => {
      created.textures.forEach((tex) => tex.dispose());
      Object.values(created).forEach((entry) => {
        if (entry instanceof THREE.Material) {
          entry.dispose();
        }
      });
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = Math.sin(t * 0.32) * 0.72 + 0.35;
    }

    if (hookRef.current) {
      hookRef.current.position.y = -2.2 + Math.sin(t * 0.75) * 0.24;
    }

    if (beaconRef.current) {
      beaconRef.current.intensity = Math.sin(t * 4.2) > 0.2 ? 2.4 : 0.15;
    }

    if (groupRef.current && !userControlledRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.sin(t * 0.16) * 0.04,
        0.04
      );
    }
  });

  if (!assets) return null;

  const TOTAL_FLOORS = 10;
  const FLOOR_HEIGHT = 1.1;
  const FLOOR_WIDTH = 5.2;
  const FLOOR_DEPTH = 5.2;

  const foundationProg = Math.min(1, Math.max(0, progress / 0.2));
  const steelProg = Math.min(1, Math.max(0, (progress - 0.16) / 0.28));
  const floorProg = Math.min(1, Math.max(0, (progress - 0.38) / 0.32));
  const glassProg = Math.min(1, Math.max(0, (progress - 0.64) / 0.24));
  const crownProg = Math.min(1, Math.max(0, (progress - 0.85) / 0.15));

  const easedFoundation = easeOutCubic(foundationProg);
  const easedCrown = easeOutCubic(crownProg);
  const coreHeight = Math.max(0.05, easeOutCubic(steelProg) * TOTAL_FLOORS * FLOOR_HEIGHT);

  const cornerX = (FLOOR_WIDTH - 0.55) / 2;
  const cornerZ = (FLOOR_DEPTH - 0.55) / 2;
  const fenceHalf = 4.55;
  const fenceHeight = 0.85;

  return (
    <group ref={groupRef} position={[0, -3.5, 0]}>
      {/* Ground plane with subtle architectural grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={assets.ground}>
        <planeGeometry args={[72, 72]} />
      </mesh>

      {/* Architectural Site Plinth */}
      <mesh position={[0, 0.04, 0]} receiveShadow material={assets.plinth}>
        <boxGeometry args={[10.4, 0.08, 10.4]} />
      </mesh>

      {/* Access Road & Markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 8.6]} receiveShadow material={assets.road}>
        <planeGeometry args={[42, 4.2]} />
      </mesh>
      {[-12, -8, -4, 0, 4, 8, 12].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 8.6]} material={assets.roadMarking}>
          <planeGeometry args={[1.8, 0.14]} />
        </mesh>
      ))}

      {/* Proper Perimeter Safety Fencing (Posts + Horizontal Rails) */}
      <group>
        {[
          [-fenceHalf, -fenceHalf],
          [fenceHalf, -fenceHalf],
          [-fenceHalf, fenceHalf],
          [fenceHalf, fenceHalf],
          [0, -fenceHalf],
          [0, fenceHalf],
          [-fenceHalf, 0],
          [fenceHalf, 0],
        ].map(([x, z], idx) => (
          <mesh key={`post-${idx}`} position={[x, fenceHeight / 2 + 0.08, z]} material={assets.fence} castShadow>
            <boxGeometry args={[0.09, fenceHeight, 0.09]} />
          </mesh>
        ))}
        {/* Horizontal Rails */}
        {[0.38, 0.78].map((railY) => (
          <group key={`rails-${railY}`}>
            <mesh position={[0, railY + 0.08, -fenceHalf]} material={assets.fence}>
              <boxGeometry args={[fenceHalf * 2, 0.05, 0.05]} />
            </mesh>
            <mesh position={[0, railY + 0.08, fenceHalf]} material={assets.fence}>
              <boxGeometry args={[fenceHalf * 2, 0.05, 0.05]} />
            </mesh>
            <mesh position={[-fenceHalf, railY + 0.08, 0]} material={assets.fence}>
              <boxGeometry args={[0.05, 0.05, fenceHalf * 2]} />
            </mesh>
            <mesh position={[fenceHalf, railY + 0.08, 0]} material={assets.fence}>
              <boxGeometry args={[0.05, 0.05, fenceHalf * 2]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 1. Excavation & Foundation */}
      <group scale={[easedFoundation, easedFoundation, easedFoundation]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow material={assets.concreteBase}>
          <boxGeometry args={[FLOOR_WIDTH + 1.4, 0.4, FLOOR_DEPTH + 1.4]} />
        </mesh>
        <mesh position={[0, 0.52, -(FLOOR_DEPTH + 1.1) / 2]} material={assets.concreteBase} castShadow>
          <boxGeometry args={[FLOOR_WIDTH + 1.4, 0.52, 0.28]} />
        </mesh>
        <mesh position={[0, 0.52, (FLOOR_DEPTH + 1.1) / 2]} material={assets.concreteBase} castShadow>
          <boxGeometry args={[FLOOR_WIDTH + 1.4, 0.52, 0.28]} />
        </mesh>
        {[-2, -1, 0, 1, 2].map((i) => (
          <mesh key={`rebar-x-${i}`} position={[i, 0.49, 0]} rotation={[Math.PI / 2, 0, 0]} material={assets.rebar}>
            <cylinderGeometry args={[0.025, 0.025, FLOOR_DEPTH - 0.1, 6]} />
          </mesh>
        ))}
        {[-2, -1, 0, 1, 2].map((i) => (
          <mesh key={`rebar-z-${i}`} position={[0, 0.49, i]} rotation={[0, 0, Math.PI / 2]} material={assets.rebar}>
            <cylinderGeometry args={[0.025, 0.025, FLOOR_WIDTH - 0.1, 6]} />
          </mesh>
        ))}
      </group>

      {/* 2. Central Concrete Core & Gunmetal Steel Frame */}
      {steelProg > 0.02 && (
        <mesh
          position={[0, coreHeight / 2 + 0.44, 0]}
          castShadow
          receiveShadow
          material={assets.coreShaft}
        >
          <boxGeometry args={[1.95, coreHeight, 1.95]} />
        </mesh>
      )}

      {Array.from({ length: TOTAL_FLOORS }).map((_, floorIdx) => {
        const localSteel = Math.min(1, Math.max(0, steelProg * TOTAL_FLOORS - floorIdx));
        if (localSteel <= 0.01) return null;
        const easedSteel = easeOutCubic(localSteel);
        const floorY = 0.44 + floorIdx * FLOOR_HEIGHT;

        return (
          <group
            key={`steel-floor-${floorIdx}`}
            position={[0, floorY, 0]}
            scale={[1, easedSteel, 1]}
          >
            {[
              [-cornerX, -cornerZ],
              [cornerX, -cornerZ],
              [-cornerX, cornerZ],
              [cornerX, cornerZ],
            ].map(([cx, cz], colIdx) => (
              <mesh
                key={`col-${colIdx}`}
                position={[cx, FLOOR_HEIGHT / 2, cz]}
                material={assets.steel}
                castShadow
              >
                <boxGeometry args={[0.24, FLOOR_HEIGHT, 0.24]} />
              </mesh>
            ))}

            {/* Secondary midpoint columns for realistic bay spacing */}
            {[
              [0, -cornerZ],
              [0, cornerZ],
              [-cornerX, 0],
              [cornerX, 0],
            ].map(([cx, cz], colIdx) => (
              <mesh
                key={`midcol-${colIdx}`}
                position={[cx, FLOOR_HEIGHT / 2, cz]}
                material={assets.steel}
                castShadow
              >
                <boxGeometry args={[0.16, FLOOR_HEIGHT, 0.16]} />
              </mesh>
            ))}

            {/* Perimeter steel girders */}
            <mesh position={[0, FLOOR_HEIGHT, -cornerZ]} material={assets.steel} castShadow>
              <boxGeometry args={[FLOOR_WIDTH - 0.35, 0.14, 0.14]} />
            </mesh>
            <mesh position={[0, FLOOR_HEIGHT, cornerZ]} material={assets.steel} castShadow>
              <boxGeometry args={[FLOOR_WIDTH - 0.35, 0.14, 0.14]} />
            </mesh>
            <mesh position={[-cornerX, FLOOR_HEIGHT, 0]} material={assets.steel} castShadow>
              <boxGeometry args={[0.14, 0.14, FLOOR_DEPTH - 0.35]} />
            </mesh>
            <mesh position={[cornerX, FLOOR_HEIGHT, 0]} material={assets.steel} castShadow>
              <boxGeometry args={[0.14, 0.14, FLOOR_DEPTH - 0.35]} />
            </mesh>
          </group>
        );
      })}

      {/* Tower Crane (Active until final crown completion) */}
      {progress < 0.96 && steelProg > 0.08 && (
        <group position={[4.1, 0.08, 4.1]}>
          <mesh position={[0, 0.22, 0]} material={assets.concreteBase} castShadow>
            <boxGeometry args={[1.4, 0.44, 1.4]} />
          </mesh>

          <mesh position={[0, 7.5, 0]} material={assets.craneYellow} castShadow>
            <boxGeometry args={[0.62, 14.8, 0.62]} />
          </mesh>

          {Array.from({ length: 8 }).map((_, bIdx) => (
            <mesh key={`brace-${bIdx}`} position={[0, 1.6 + bIdx * 1.65, 0]} material={assets.steel}>
              <boxGeometry args={[0.68, 0.07, 0.68]} />
            </mesh>
          ))}

          <mesh position={[0, 15.1, 0]} material={assets.counterweight}>
            <cylinderGeometry args={[0.56, 0.56, 0.75, 10]} />
          </mesh>
          <mesh position={[0.45, 15.3, 0.28]} material={assets.glass}>
            <boxGeometry args={[0.72, 0.72, 0.72]} />
          </mesh>

          <group ref={craneJibRef} position={[0, 15.5, 0]}>
            <mesh position={[0, 1.1, 0]} material={assets.craneYellow}>
              <coneGeometry args={[0.62, 2.2, 4]} />
            </mesh>
            <mesh position={[-4.2, 0, 0]} material={assets.craneYellow} castShadow>
              <boxGeometry args={[9.0, 0.4, 0.4]} />
            </mesh>
            <mesh position={[2.4, 0, 0]} material={assets.craneYellow}>
              <boxGeometry args={[4.6, 0.4, 0.4]} />
            </mesh>
            <mesh position={[3.6, -0.36, 0]} material={assets.counterweight} castShadow>
              <boxGeometry args={[1.5, 0.72, 0.85]} />
            </mesh>
            <mesh position={[-3.9, -0.28, 0]} material={assets.steel}>
              <boxGeometry args={[0.52, 0.18, 0.44]} />
            </mesh>
            <mesh position={[-3.9, -1.2, 0]} material={assets.counterweight}>
              <cylinderGeometry args={[0.022, 0.022, 1.8, 6]} />
            </mesh>
            <mesh ref={hookRef} position={[-3.9, -2.2, 0]} material={assets.steel} castShadow>
              <boxGeometry args={[0.26, 0.36, 0.26]} />
            </mesh>
          </group>
        </group>
      )}

      {/* 3. Concrete Floor Slabs (with real smooth vertical rise animation) */}
      {Array.from({ length: TOTAL_FLOORS }).map((_, floorIdx) => {
        const localFloor = Math.min(1, Math.max(0, floorProg * TOTAL_FLOORS - floorIdx));
        if (localFloor <= 0.01) return null;
        const easedFloor = easeOutCubic(localFloor);
        const targetY = 0.44 + floorIdx * FLOOR_HEIGHT;
        const slabY = targetY - (1 - easedFloor) * 1.1;

        return (
          <group
            key={`floor-slab-${floorIdx}`}
            position={[0, slabY, 0]}
            scale={[0.92 + easedFloor * 0.08, 1, 0.92 + easedFloor * 0.08]}
          >
            <mesh castShadow receiveShadow material={assets.concrete}>
              <boxGeometry args={[FLOOR_WIDTH, 0.22, FLOOR_DEPTH]} />
            </mesh>
            {/* Dark architectural slab edge spandrel */}
            <mesh position={[0, 0, -(FLOOR_DEPTH / 2) + 0.01]} material={assets.parapet}>
              <boxGeometry args={[FLOOR_WIDTH + 0.02, 0.24, 0.05]} />
            </mesh>
            <mesh position={[0, 0, FLOOR_DEPTH / 2 - 0.01]} material={assets.parapet}>
              <boxGeometry args={[FLOOR_WIDTH + 0.02, 0.24, 0.05]} />
            </mesh>
            <mesh position={[-(FLOOR_WIDTH / 2) + 0.01, 0, 0]} material={assets.parapet}>
              <boxGeometry args={[0.05, 0.24, FLOOR_DEPTH + 0.02]} />
            </mesh>
            <mesh position={[FLOOR_WIDTH / 2 - 0.01, 0, 0]} material={assets.parapet}>
              <boxGeometry args={[0.05, 0.24, FLOOR_DEPTH + 0.02]} />
            </mesh>
          </group>
        );
      })}

      {/* 4. Glass Curtain Wall Facade & Anodized Aluminum Mullions */}
      {Array.from({ length: TOTAL_FLOORS }).map((_, floorIdx) => {
        const localGlass = Math.min(1, Math.max(0, glassProg * TOTAL_FLOORS - floorIdx));
        if (localGlass <= 0.01) return null;
        const easedGlass = easeOutCubic(localGlass);
        const floorY = 0.44 + floorIdx * FLOOR_HEIGHT + FLOOR_HEIGHT / 2;

        return (
          <group
            key={`glass-floor-${floorIdx}`}
            position={[0, floorY - (1 - easedGlass) * 0.35, 0]}
            scale={[1, easedGlass, 1]}
          >
            <mesh position={[0, 0, -(FLOOR_DEPTH / 2)]} material={assets.glass}>
              <boxGeometry args={[FLOOR_WIDTH - 0.08, FLOOR_HEIGHT - 0.16, 0.06]} />
            </mesh>
            <mesh position={[0, 0, FLOOR_DEPTH / 2]} material={assets.glass}>
              <boxGeometry args={[FLOOR_WIDTH - 0.08, FLOOR_HEIGHT - 0.16, 0.06]} />
            </mesh>
            <mesh position={[-(FLOOR_WIDTH / 2), 0, 0]} material={assets.glass}>
              <boxGeometry args={[0.06, FLOOR_HEIGHT - 0.16, FLOOR_DEPTH - 0.08]} />
            </mesh>
            <mesh position={[FLOOR_WIDTH / 2, 0, 0]} material={assets.glass}>
              <boxGeometry args={[0.06, FLOOR_HEIGHT - 0.16, FLOOR_DEPTH - 0.08]} />
            </mesh>

            {/* Anodized Aluminum Mullions on all 4 elevations */}
            {[-1.7, -0.56, 0.56, 1.7].map((m) => (
              <React.Fragment key={`mullion-${m}`}>
                <mesh position={[m, 0, FLOOR_DEPTH / 2 + 0.04]} material={assets.mullion}>
                  <boxGeometry args={[0.055, FLOOR_HEIGHT, 0.04]} />
                </mesh>
                <mesh position={[m, 0, -(FLOOR_DEPTH / 2 + 0.04)]} material={assets.mullion}>
                  <boxGeometry args={[0.055, FLOOR_HEIGHT, 0.04]} />
                </mesh>
                <mesh position={[FLOOR_WIDTH / 2 + 0.04, 0, m]} material={assets.mullion}>
                  <boxGeometry args={[0.04, FLOOR_HEIGHT, 0.055]} />
                </mesh>
                <mesh position={[-(FLOOR_WIDTH / 2 + 0.04), 0, m]} material={assets.mullion}>
                  <boxGeometry args={[0.04, FLOOR_HEIGHT, 0.055]} />
                </mesh>
              </React.Fragment>
            ))}
          </group>
        );
      })}

      {/* 5. Completed Crown, Landscaped Terrace & Architectural Spire */}
      {easedCrown > 0.02 && (
        <group
          position={[0, 0.44 + TOTAL_FLOORS * FLOOR_HEIGHT, 0]}
          scale={[easedCrown, easedCrown, easedCrown]}
        >
          <mesh position={[0, 0.1, 0]} material={assets.terrace} receiveShadow>
            <boxGeometry args={[FLOOR_WIDTH - 0.35, 0.18, FLOOR_DEPTH - 0.35]} />
          </mesh>

          <mesh position={[0, 0.88, 0]} material={assets.glass} castShadow>
            <boxGeometry args={[3.1, 1.45, 3.1]} />
          </mesh>
          <mesh position={[0, 1.66, 0]} material={assets.parapet} castShadow>
            <boxGeometry args={[3.35, 0.16, 3.35]} />
          </mesh>

          <mesh position={[0, 0.56, -(FLOOR_DEPTH - 0.35) / 2]} material={assets.parapet}>
            <boxGeometry args={[FLOOR_WIDTH - 0.15, 0.9, 0.12]} />
          </mesh>
          <mesh position={[0, 0.56, (FLOOR_DEPTH - 0.35) / 2]} material={assets.parapet}>
            <boxGeometry args={[FLOOR_WIDTH - 0.15, 0.9, 0.12]} />
          </mesh>
          <mesh position={[-(FLOOR_WIDTH - 0.35) / 2, 0.56, 0]} material={assets.parapet}>
            <boxGeometry args={[0.12, 0.9, FLOOR_DEPTH - 0.15]} />
          </mesh>
          <mesh position={[(FLOOR_WIDTH - 0.35) / 2, 0.56, 0]} material={assets.parapet}>
            <boxGeometry args={[0.12, 0.9, FLOOR_DEPTH - 0.15]} />
          </mesh>

          <mesh position={[0, 3.15, 0]} material={assets.mullion} castShadow>
            <cylinderGeometry args={[0.055, 0.22, 2.9, 12]} />
          </mesh>

          <mesh position={[0, 4.65, 0]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshBasicMaterial color="#DC2626" />
          </mesh>
          <pointLight ref={beaconRef} position={[0, 4.65, 0]} color="#DC2626" distance={10} intensity={2} />
        </group>
      )}
    </group>
  );
};
