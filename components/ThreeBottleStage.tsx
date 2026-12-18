'use client';

import React, { useMemo, useRef, useState, Suspense, Component, ComponentRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
  ContactShadows,
} from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw, Eye, Droplets, Sparkles as SparkleIcon } from 'lucide-react';

type CameraPresetKey = 'hero' | 'condensation' | 'orchard';

interface CameraPreset {
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  description: string;
}

const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  hero: {
    label: 'Studio Hero',
    position: [0, 0.35, 5.2],
    target: [0, 0.1, 0],
    description: 'Full sculpted flacon silhouette with orbital green apples',
  },
  condensation: {
    label: 'Glass & Dew',
    position: [1.35, 0.45, 2.75],
    target: [0, 0.15, 0],
    description: 'Macro specular reflection across chilled condensation beads',
  },
  orchard: {
    label: 'Crown Pour',
    position: [-2.1, 1.85, 3.8],
    target: [0, 0.25, 0],
    description: 'Elevated angle revealing golden-green splash architecture',
  },
};

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-verde-ivory/10 bg-verde-emerald/30 p-8 text-center">
          <p className="text-lg font-light text-verde-ivory">
            Interactive 3D Stage Unavailable
          </p>
          <p className="mt-2 max-w-md text-sm text-verde-ivory/65">
            Your browser graphics context could not initialize WebGL. Continue
            scrolling to explore the rest of the VERDÉ experience.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function createVerdeLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte emerald background
    const bg = ctx.createLinearGradient(0, 0, 1024, 512);
    bg.addColorStop(0, '#071810');
    bg.addColorStop(0.5, '#0D291C');
    bg.addColorStop(1, '#06150E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    // Fine gold frame
    ctx.strokeStyle = '#C9A45C';
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 28, 968, 456);

    ctx.strokeStyle = 'rgba(201, 164, 92, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, 936, 424);

    // Typography
    ctx.textAlign = 'center';
    ctx.fillStyle = '#C9A45C';
    ctx.font = '500 26px Outfit, sans-serif';
    ctx.fillText('ORCHARD RESERVE  ·  FIRST PRESS', 512, 145);

    ctx.fillStyle = '#F5F3E9';
    ctx.font = '300 124px Outfit, sans-serif';
    ctx.fillText('VERDÉ', 512, 285);

    ctx.fillStyle = '#78B957';
    ctx.font = '400 28px Outfit, sans-serif';
    ctx.fillText('PURE COLD-PRESSED APPLE JUICE', 512, 365);

    ctx.fillStyle = 'rgba(245, 243, 233, 0.55)';
    ctx.font = '300 22px Outfit, sans-serif';
    ctx.fillText('330 ML  ·  SERVE CHILLED 4°C', 512, 418);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function CondensationDroplets() {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const count = 180;

  const droplets = useMemo(() => {
    const items: { x: number; y: number; z: number; scale: number }[] = [];
    for (let i = 0; i < count; i++) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const randA = seedA - Math.floor(seedA);
      const seedB = Math.sin(i * 78.233) * 19341.123;
      const randB = seedB - Math.floor(seedB);
      const seedC = Math.sin(i * 37.719) * 9831.451;
      const randC = seedC - Math.floor(seedC);

      const angle = randA * Math.PI * 2;
      const y = -0.95 + randB * 1.55;
      const radius = 0.515;
      items.push({
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        scale: 0.012 + randC * 0.022,
      });
    }
    return items;
  }, []);

  React.useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    droplets.forEach((d, idx) => {
      dummy.position.set(d.x, d.y, d.z);
      dummy.scale.set(d.scale, d.scale * 1.25, d.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [droplets]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshPhysicalMaterial
        color="#f5f3e9"
        transmission={0.92}
        roughness={0.04}
        ior={1.33}
        thickness={0.15}
        transparent
        opacity={0.85}
      />
    </instancedMesh>
  );
}

function FloatingGreenApple({
  position,
  scale,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  const appleGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const angle = t * Math.PI;
      const dimple = Math.sin(t * Math.PI);
      const r =
        Math.sin(angle) * (0.48 + 0.08 * Math.sin(t * Math.PI * 2)) *
        (0.85 + 0.15 * dimple);
      const y = -Math.cos(angle) * 0.45 - (t < 0.12 || t > 0.88 ? 0.04 : 0);
      pts.push(new THREE.Vector2(Math.max(0.001, r), y));
    }
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.28 * speed;
    groupRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.6 * speed) * 0.14;
  });

  return (
    <Float speed={1.6 * speed} rotationIntensity={0.4} floatIntensity={0.55}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh geometry={appleGeometry} castShadow>
          <meshPhysicalMaterial
            color="#68AD47"
            roughness={0.18}
            metalness={0.04}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
          />
        </mesh>
        {/* Stem */}
        <mesh position={[0, 0.45, 0]} rotation={[0.1, 0, -0.15]}>
          <cylinderGeometry args={[0.022, 0.032, 0.22, 10]} />
          <meshStandardMaterial color="#8A6932" roughness={0.6} />
        </mesh>
        {/* Leaf */}
        <mesh
          position={[0.14, 0.49, 0.02]}
          rotation={[0.4, 0.2, -0.65]}
          scale={[1.2, 0.45, 0.18]}
        >
          <sphereGeometry args={[0.14, 14, 14]} />
          <meshPhysicalMaterial
            color="#78B957"
            roughness={0.28}
            clearcoat={0.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

function LiquidSplashRibbons() {
  const groupRef = useRef<THREE.Group | null>(null);

  const { tubeGeoA, tubeGeoB } = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, -0.65, 0.25),
      new THREE.Vector3(-0.85, -0.25, 0.85),
      new THREE.Vector3(0.05, 0.15, 0.92),
      new THREE.Vector3(0.95, 0.48, 0.45),
      new THREE.Vector3(1.5, 0.85, -0.35),
    ]);

    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.35, -0.82, -0.2),
      new THREE.Vector3(0.78, -0.38, -0.82),
      new THREE.Vector3(-0.1, 0.08, -0.88),
      new THREE.Vector3(-0.98, 0.42, -0.35),
      new THREE.Vector3(-1.38, 0.92, 0.35),
    ]);

    return {
      tubeGeoA: new THREE.TubeGeometry(curveA, 64, 0.036, 16, false),
      tubeGeoB: new THREE.TubeGeometry(curveB, 64, 0.028, 16, false),
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.16;
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={tubeGeoA}>
        <meshPhysicalMaterial
          color="#9AD66B"
          transmission={0.82}
          roughness={0.08}
          ior={1.36}
          thickness={0.4}
          clearcoat={1}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh geometry={tubeGeoB}>
        <meshPhysicalMaterial
          color="#C9A45C"
          transmission={0.78}
          roughness={0.1}
          ior={1.36}
          thickness={0.35}
          clearcoat={1}
          transparent
          opacity={0.78}
        />
      </mesh>
    </group>
  );
}

function VerdeBottleAssembly() {
  const bottleRef = useRef<THREE.Group | null>(null);

  const { bottleGeo, liquidGeo, labelTexture } = useMemo(() => {
    // Outer glass profile
    const outerPts = [
      new THREE.Vector2(0.001, -1.25),
      new THREE.Vector2(0.42, -1.25),
      new THREE.Vector2(0.51, -1.16),
      new THREE.Vector2(0.51, 0.35),
      new THREE.Vector2(0.48, 0.56),
      new THREE.Vector2(0.24, 0.85),
      new THREE.Vector2(0.21, 1.32),
      new THREE.Vector2(0.23, 1.38),
      new THREE.Vector2(0.18, 1.38),
    ];

    // Inner golden-green liquid profile
    const innerPts = [
      new THREE.Vector2(0.001, -1.12),
      new THREE.Vector2(0.44, -1.12),
      new THREE.Vector2(0.45, 0.33),
      new THREE.Vector2(0.42, 0.5),
      new THREE.Vector2(0.21, 0.72),
      new THREE.Vector2(0.001, 0.72),
    ];

    return {
      bottleGeo: new THREE.LatheGeometry(outerPts, 48),
      liquidGeo: new THREE.LatheGeometry(innerPts, 40),
      labelTexture: createVerdeLabelTexture(),
    };
  }, []);

  useFrame((state) => {
    if (!bottleRef.current) return;
    bottleRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.22;
    bottleRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.9) * 0.04;
  });

  return (
    <group ref={bottleRef}>
      {/* Sculpted glass vessel */}
      <mesh geometry={bottleGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#1B4D35"
          transmission={0.78}
          roughness={0.07}
          metalness={0.05}
          ior={1.52}
          thickness={0.75}
          clearcoat={1}
          clearcoatRoughness={0.06}
          attenuationColor="#0B2419"
          attenuationDistance={1.4}
        />
      </mesh>

      {/* Golden-emerald juice core */}
      <mesh geometry={liquidGeo}>
        <meshPhysicalMaterial
          color="#8FC95B"
          emissive="#254C1D"
          emissiveIntensity={0.35}
          roughness={0.14}
          transmission={0.55}
          ior={1.35}
          thickness={0.8}
        />
      </mesh>

      {/* Front wrap label */}
      <mesh position={[0, -0.28, 0]} rotation={[0, -Math.PI * 0.5, 0]}>
        <cylinderGeometry
          args={[0.514, 0.514, 0.92, 48, 1, true, -0.95, 1.9]}
        />
        <meshStandardMaterial
          map={labelTexture}
          roughness={0.35}
          metalness={0.28}
        />
      </mesh>

      {/* Brushed gold neck collar */}
      <mesh position={[0, 1.04, 0]}>
        <cylinderGeometry args={[0.215, 0.222, 0.22, 36]} />
        <meshStandardMaterial
          color="#C9A45C"
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>

      {/* Luxury emerald-gold cap */}
      <mesh position={[0, 1.36, 0]}>
        <cylinderGeometry args={[0.225, 0.225, 0.22, 36]} />
        <meshStandardMaterial
          color="#C9A45C"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.21, 0.225, 0.04, 36]} />
        <meshStandardMaterial
          color="#0B2419"
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>

      <CondensationDroplets />
    </group>
  );
}

function CameraRig({
  preset,
  controlsRef,
}: {
  preset: CameraPreset;
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
}) {
  const { camera } = useThree();
  const targetPos = useMemo(
    () => new THREE.Vector3(...preset.position),
    [preset]
  );
  const targetLook = useMemo(
    () => new THREE.Vector3(...preset.target),
    [preset]
  );
  const transitioning = useRef(true);

  React.useEffect(() => {
    transitioning.current = true;
  }, [preset]);

  useFrame((_, delta) => {
    if (!transitioning.current) return;
    const step = Math.min(1, delta * 3.2);
    camera.position.lerp(targetPos, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(targetPos) < 0.03) {
      transitioning.current = false;
    }
  });

  return null;
}

export default function ThreeBottleStage() {
  const [activePreset, setActivePreset] = useState<CameraPresetKey>('hero');
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null);

  const currentPreset = CAMERA_PRESETS[activePreset];

  return (
    <section
      id="reserve-3d"
      className="relative scroll-mt-24 py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-verde-black via-verde-emerald/40 to-verde-black overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="verde-glow-orb absolute -top-24 left-1/2 -translate-x-1/2 h-[440px] w-[620px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-verde-gold/30 bg-verde-gold/10 px-4 py-1.5">
              <SparkleIcon className="h-3.5 w-3.5 text-verde-gold" />
              <span className="verde-eyebrow text-verde-gold">
                Interactive 3D Atelier
              </span>
            </div>

            <h2 className="verde-subheadline font-light text-verde-ivory">
              Inspect Every{' '}
              <span className="verde-text-gradient font-normal">
                Refraction.
              </span>
            </h2>

            <p className="text-sm md:text-base text-verde-ivory/75 font-light leading-relaxed">
              Rotate the sculpted VERDÉ flacon in real time. Observe how studio
              light travels through emerald-tinted glass, golden-green cold-pressed
              apple nectar, and chilled condensation droplets.
            </p>

            {/* Camera Preset Controls */}
            <div className="space-y-3 pt-2">
              <span className="block text-[11px] uppercase tracking-[0.24em] text-verde-ivory/50">
                Camera Angles
              </span>
              <div className="flex flex-wrap gap-2.5">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map(
                  (key) => {
                    const isActive = activePreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActivePreset(key)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider transition-all duration-300 ${
                          isActive
                            ? 'bg-verde-apple text-verde-black shadow-verde-glow'
                            : 'border border-verde-ivory/15 bg-verde-emerald/40 text-verde-ivory/80 hover:border-verde-apple/50 hover:text-verde-ivory'
                        }`}
                      >
                        {key === 'hero' && <Eye className="h-3.5 w-3.5" />}
                        {key === 'condensation' && (
                          <Droplets className="h-3.5 w-3.5" />
                        )}
                        {key === 'orchard' && (
                          <SparkleIcon className="h-3.5 w-3.5" />
                        )}
                        {CAMERA_PRESETS[key].label}
                      </button>
                    );
                  }
                )}
              </div>
              <p className="text-xs text-verde-ivory/60 pt-1">
                {currentPreset.description}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2 text-xs text-verde-ivory/55">
              <RotateCcw className="h-3.5 w-3.5 text-verde-gold" />
              <span>Drag anywhere on the canvas to orbit 360°</span>
            </div>
          </div>

          {/* Right 3D Canvas Stage */}
          <div className="lg:col-span-7">
            <div className="relative h-[460px] sm:h-[540px] lg:h-[600px] w-full rounded-3xl border border-verde-ivory/10 bg-gradient-to-b from-verde-emerald/35 via-verde-black/90 to-verde-black shadow-verde-glow overflow-hidden">
              <WebGLErrorBoundary>
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.25em] text-verde-ivory/60">
                      Calibrating 3D Optics...
                    </div>
                  }
                >
                  <Canvas
                    shadows
                    dpr={[1, 2]}
                    camera={{ position: [0, 0.35, 5.2], fov: 36 }}
                    gl={{
                      antialias: true,
                      alpha: true,
                      toneMapping: THREE.ACESFilmicToneMapping,
                      toneMappingExposure: 1.15,
                    }}
                  >
                    <ambientLight intensity={0.45} color="#dcebd7" />
                    <spotLight
                      position={[4, 6, 4]}
                      angle={0.35}
                      penumbra={0.8}
                      intensity={2.2}
                      color="#f5f3e9"
                      castShadow
                    />
                    <pointLight
                      position={[-4, -2, 3]}
                      intensity={1.4}
                      color="#78B957"
                    />
                    <pointLight
                      position={[3, 1, -3]}
                      intensity={1.8}
                      color="#C9A45C"
                    />

                    {/* Self-contained procedural studio environment */}
                    <Environment resolution={256}>
                      <group rotation={[-Math.PI / 4, 0, 0]}>
                        <Lightformer
                          form="rect"
                          intensity={3.2}
                          color="#F5F3E9"
                          position={[0, 4, 4]}
                          scale={[6, 2, 1]}
                        />
                        <Lightformer
                          form="rect"
                          intensity={2.2}
                          color="#78B957"
                          position={[-5, 1, 1]}
                          rotation={[0, Math.PI / 2, 0]}
                          scale={[5, 4, 1]}
                        />
                        <Lightformer
                          form="rect"
                          intensity={2.0}
                          color="#C9A45C"
                          position={[5, 0, -1]}
                          rotation={[0, -Math.PI / 2, 0]}
                          scale={[5, 3, 1]}
                        />
                      </group>
                    </Environment>

                    <VerdeBottleAssembly />
                    <LiquidSplashRibbons />

                    <FloatingGreenApple
                      position={[-1.65, 0.72, -0.45]}
                      scale={0.78}
                      speed={1}
                    />
                    <FloatingGreenApple
                      position={[1.72, -0.48, 0.32]}
                      scale={0.88}
                      speed={0.85}
                    />
                    <FloatingGreenApple
                      position={[-1.32, -0.92, 0.65]}
                      scale={0.52}
                      speed={1.25}
                    />

                    <Sparkles
                      count={48}
                      scale={[5.5, 4, 4]}
                      size={2.2}
                      speed={0.3}
                      color="#C9A45C"
                    />

                    <ContactShadows
                      position={[0, -1.45, 0]}
                      opacity={0.65}
                      scale={7}
                      blur={2.5}
                      far={4}
                      color="#020503"
                    />

                    <OrbitControls
                      ref={controlsRef}
                      enableZoom={false}
                      enablePan={false}
                      enableDamping
                      dampingFactor={0.06}
                      minPolarAngle={Math.PI * 0.22}
                      maxPolarAngle={Math.PI * 0.68}
                    />

                    <CameraRig preset={currentPreset} controlsRef={controlsRef} />
                  </Canvas>
                </Suspense>
              </WebGLErrorBoundary>

              {/* Corner badge */}
              <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-verde-ivory/15 bg-verde-black/70 px-3.5 py-1.5 backdrop-blur-md text-[10px] uppercase tracking-[0.22em] text-verde-ivory/70">
                Real-Time WebGL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
