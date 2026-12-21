"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { MenuCategoryId } from "@/data/menu";

export interface Cafe3DShowcaseProps {
  activeCategory: MenuCategoryId;
  /** Normalized scroll progress from 0 to 1 */
  scrollProgress?: number;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*  Shared Palette Constants                                                  */
/* -------------------------------------------------------------------------- */
const PALETTE = {
  espresso: "#2C1E16",
  espressoDark: "#1E140E",
  crema: "#5C3A24",
  foam: "#E7D5BC",
  cream: "#F5EDE2",
  creamWarm: "#E8DAC6",
  gold: "#C6922B",
  goldBright: "#E0B45A",
  slate: "#231B16",
  bun: "#B98040",
  bunDeep: "#8E5D28",
  patty: "#3B2418",
  cheese: "#D69E2E",
  lettuce: "#336B36",
  mint: "#2E7D32",
  limeRind: "#2F6C2E",
  limePulp: "#DCE8C2",
  tomato: "#9B3426",
  fryGold: "#D49B3E",
  nachoGold: "#C88B2E",
};

/* -------------------------------------------------------------------------- */
/*  WebGL Availability Guard & Error Boundary                                 */
/* -------------------------------------------------------------------------- */

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

interface BoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function EditorialFallback({ activeCategory }: { activeCategory: MenuCategoryId }) {
  const labels: Record<MenuCategoryId, { title: string; subtitle: string }> = {
    "hot-beverages": {
      title: "HOT BREWS",
      subtitle: "Ceramic espresso & pours",
    },
    "cold-beverages": {
      title: "COLD BEVERAGES",
      subtitle: "Chilled glass & botanical coolers",
    },
    "fast-food": {
      title: "FAST FOOD",
      subtitle: "Toasted gourmet burgers & rolls",
    },
    snacks: {
      title: "SNACKS",
      subtitle: "Ceramic cafe sharing platters",
    },
  };
  const info = labels[activeCategory];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <span className="h-px w-10 bg-[#C6922B]/55" aria-hidden="true" />
      <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
        {info.title}
      </p>
      <p className="mt-1.5 font-serif text-lg italic text-[#2C1E16]">
        {info.subtitle}
      </p>
      <span className="mt-4 h-px w-10 bg-[#C6922B]/55" aria-hidden="true" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Helper: Smooth Scale Transition Wrapper (weighted lerp, zero bounce)      */
/* -------------------------------------------------------------------------- */

function CategoryModelSlot({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const currentScale = useRef(active ? 1 : 0.001);

  useFrame((_, rawDelta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(rawDelta, 0.05);
    const target = active ? 1 : 0.001;
    const alpha = 1 - Math.exp(-7.5 * dt);
    currentScale.current = THREE.MathUtils.lerp(
      currentScale.current,
      target,
      alpha
    );
    const s = currentScale.current;
    group.scale.setScalar(s);
    group.visible = s > 0.015;
  });

  return (
    <group ref={groupRef} scale={active ? 1 : 0.001} visible={active}>
      {children}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. Hot Beverages: Ceramic Cappuccino Cup, Gold Rim, Crema & Saucer        */
/* -------------------------------------------------------------------------- */

function CappuccinoCupModel() {
  const geometries = useMemo(() => {
    // Curved ceramic cup outer/inner profile
    const cupPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.5, 0.06),
      new THREE.Vector2(0.62, 0.34),
      new THREE.Vector2(0.76, 0.72),
      new THREE.Vector2(0.81, 0.98),
      new THREE.Vector2(0.79, 1.04),
      new THREE.Vector2(0.73, 1.04),
      new THREE.Vector2(0.71, 0.97),
      new THREE.Vector2(0.66, 0.72),
      new THREE.Vector2(0.5, 0.24),
      new THREE.Vector2(0.0, 0.14),
    ];
    const cupGeo = new THREE.LatheGeometry(cupPoints, 48);

    // Matching curved saucer profile
    const saucerPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.64, 0.0),
      new THREE.Vector2(0.72, 0.05),
      new THREE.Vector2(1.06, 0.15),
      new THREE.Vector2(1.26, 0.27),
      new THREE.Vector2(1.28, 0.32),
      new THREE.Vector2(1.22, 0.33),
      new THREE.Vector2(1.0, 0.21),
      new THREE.Vector2(0.64, 0.1),
      new THREE.Vector2(0.0, 0.1),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerPoints, 56);

    return { cupGeo, saucerGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.cupGeo.dispose();
      geometries.saucerGeo.dispose();
    };
  }, [geometries]);

  return (
    <group position={[0, -0.52, 0]}>
      {/* Matching Ceramic Saucer */}
      <mesh geometry={geometries.saucerGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={PALETTE.cream}
          roughness={0.22}
          metalness={0.04}
        />
      </mesh>
      {/* Saucer Gold Rim Trim */}
      <mesh position={[0, 0.315, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.245, 0.014, 12, 64]} />
        <meshStandardMaterial
          color={PALETTE.gold}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Cup seated on saucer well */}
      <group position={[0, 0.1, 0]}>
        <mesh geometry={geometries.cupGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={PALETTE.cream}
            roughness={0.2}
            metalness={0.05}
          />
        </mesh>

        {/* Gold rim accent */}
        <mesh position={[0, 1.035, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.76, 0.022, 16, 64]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Subtle gold foot band */}
        <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.505, 0.012, 12, 48]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* Ceramic Handle */}
        <mesh
          position={[0.76, 0.57, 0]}
          rotation={[0, 0, -Math.PI * 0.42]}
          castShadow
        >
          <torusGeometry args={[0.26, 0.068, 16, 36, Math.PI * 1.18]} />
          <meshStandardMaterial
            color={PALETTE.cream}
            roughness={0.2}
            metalness={0.05}
          />
        </mesh>

        {/* Espresso Crema Surface */}
        <mesh position={[0, 0.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.705, 48]} />
          <meshStandardMaterial
            color={PALETTE.crema}
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>

        {/* Velvety latte foam rosette ring */}
        <mesh position={[0, 0.944, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.22, 0.44, 48]} />
          <meshStandardMaterial
            color={PALETTE.foam}
            roughness={0.55}
            metalness={0.0}
          />
        </mesh>
        <mesh position={[0, 0.945, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.14, 32]} />
          <meshStandardMaterial
            color={PALETTE.cream}
            roughness={0.6}
            metalness={0.0}
          />
        </mesh>
      </group>

      {/* Resting Burnished Gold Spoon */}
      <group position={[0.52, 0.25, 0.72]} rotation={[0.08, -0.58, -0.14]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.018, 0.013, 0.9, 12]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            metalness={0.94}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[0.48, 0, 0]} scale={[1.35, 0.35, 0.85]} castShadow>
          <sphereGeometry args={[0.09, 20, 14]} />
          <meshStandardMaterial
            color={PALETTE.goldBright}
            metalness={0.94}
            roughness={0.16}
          />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Cold Beverages: Translucent Iced Glass, Ice, Lime, Gold Straw & Mint   */
/* -------------------------------------------------------------------------- */

function ColdBeverageModel() {
  return (
    <group position={[0, -0.82, 0]}>
      {/* Iced Coffee / Amber Botanical Liquid Core */}
      <mesh position={[0, 0.76, 0]} castShadow>
        <cylinderGeometry args={[0.56, 0.42, 1.38, 40]} />
        <meshPhysicalMaterial
          color="#7A4C2A"
          roughness={0.15}
          metalness={0.02}
          transparent
          opacity={0.78}
          clearcoat={0.6}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Creamy cold foam collar */}
      <mesh position={[0, 1.46, 0]}>
        <cylinderGeometry args={[0.568, 0.56, 0.14, 40]} />
        <meshStandardMaterial color={PALETTE.foam} roughness={0.62} />
      </mesh>

      {/* Translucent Tall Glass Shell (clearcoat physical glass compatible with alpha canvas) */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.63, 0.46, 1.84, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#FFFBF5"
          roughness={0.06}
          metalness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
          ior={1.48}
          reflectivity={0.95}
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Heavy Glass Base Puck */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.465, 0.455, 0.16, 40]} />
        <meshPhysicalMaterial
          color="#F5EDE2"
          roughness={0.12}
          metalness={0.08}
          clearcoat={1}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Delicate Glass Rim Ring */}
      <mesh position={[0, 1.84, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.628, 0.02, 16, 64]} />
        <meshPhysicalMaterial
          color="#FFFDF9"
          roughness={0.08}
          clearcoat={1}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Floating Ice Cubes */}
      {[
        { pos: [-0.18, 1.24, 0.16] as [number, number, number], rot: [0.3, 0.4, 0.2] as [number, number, number], s: 0.26 },
        { pos: [0.18, 1.38, -0.08] as [number, number, number], rot: [-0.25, 0.7, -0.35] as [number, number, number], s: 0.24 },
        { pos: [-0.04, 0.94, -0.14] as [number, number, number], rot: [0.5, -0.3, 0.15] as [number, number, number], s: 0.25 },
        { pos: [0.16, 0.62, 0.12] as [number, number, number], rot: [-0.4, 0.2, 0.5] as [number, number, number], s: 0.23 },
      ].map((cube, idx) => (
        <mesh key={idx} position={cube.pos} rotation={cube.rot}>
          <boxGeometry args={[cube.s, cube.s * 0.92, cube.s]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.08}
            metalness={0.04}
            clearcoat={1}
            transparent
            opacity={0.62}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Burnished Gold Straw */}
      <mesh position={[0.16, 1.34, -0.02]} rotation={[0.04, 0, -0.16]} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 2.25, 20]} />
        <meshStandardMaterial
          color={PALETTE.gold}
          metalness={0.94}
          roughness={0.16}
        />
      </mesh>

      {/* Lime Wheel perched on rim */}
      <group position={[0.56, 1.82, 0.14]} rotation={[0.18, -0.42, -0.58]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.31, 0.31, 0.065, 32]} />
          <meshStandardMaterial color={PALETTE.limeRind} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.034, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.26, 28]} />
          <meshStandardMaterial color={PALETTE.limePulp} roughness={0.42} />
        </mesh>
        <mesh position={[0, -0.034, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.26, 28]} />
          <meshStandardMaterial color={PALETTE.limePulp} roughness={0.42} />
        </mesh>
      </group>

      {/* Mint Leaf Accents */}
      {[
        { pos: [-0.22, 1.68, 0.18] as [number, number, number], rot: [-0.4, 0.3, 0.52] as [number, number, number], scale: [0.16, 0.025, 0.34] as [number, number, number] },
        { pos: [-0.04, 1.72, 0.24] as [number, number, number], rot: [-0.3, -0.5, -0.35] as [number, number, number], scale: [0.14, 0.025, 0.3] as [number, number, number] },
      ].map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color={PALETTE.mint} roughness={0.48} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Fast Food: Stacked Gourmet Burger on Dark Slate Board                  */
/* -------------------------------------------------------------------------- */

function BurgerModel() {
  const sesameSeeds = useMemo(
    () => [
      { pos: [0.0, 0.42, 0.0] as [number, number, number], rot: [0.05, 0.2, 0.1] as [number, number, number] },
      { pos: [0.24, 0.38, 0.18] as [number, number, number], rot: [0.35, 0.6, -0.25] as [number, number, number] },
      { pos: [-0.28, 0.37, 0.16] as [number, number, number], rot: [0.32, -0.4, 0.3] as [number, number, number] },
      { pos: [0.12, 0.37, -0.3] as [number, number, number], rot: [-0.42, 0.15, -0.15] as [number, number, number] },
      { pos: [-0.22, 0.36, -0.26] as [number, number, number], rot: [-0.38, -0.5, 0.22] as [number, number, number] },
      { pos: [0.42, 0.29, -0.05] as [number, number, number], rot: [0.1, 0.8, -0.58] as [number, number, number] },
      { pos: [-0.44, 0.28, -0.02] as [number, number, number], rot: [0.0, -0.2, 0.6] as [number, number, number] },
      { pos: [-0.04, 0.31, 0.44] as [number, number, number], rot: [0.62, 0.1, 0.08] as [number, number, number] },
      { pos: [0.34, 0.27, -0.32] as [number, number, number], rot: [-0.48, 0.45, -0.42] as [number, number, number] },
      { pos: [-0.34, 0.26, 0.34] as [number, number, number], rot: [0.52, -0.6, 0.38] as [number, number, number] },
    ],
    []
  );

  const lettuceAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  return (
    <group position={[0, -0.46, 0]}>
      {/* Dark Slate Serving Board */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.28, 1.32, 0.14, 48]} />
        <meshStandardMaterial
          color={PALETTE.slate}
          roughness={0.86}
          metalness={0.08}
        />
      </mesh>
      {/* Subtle gold inlay edge on board */}
      <mesh position={[0, 0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.011, 10, 64]} />
        <meshStandardMaterial
          color={PALETTE.gold}
          metalness={0.88}
          roughness={0.25}
        />
      </mesh>

      {/* Bottom Toasted Bun */}
      <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.72, 0.24, 48]} />
        <meshStandardMaterial color={PALETTE.bun} roughness={0.68} />
      </mesh>

      {/* Seared Patty */}
      <mesh position={[0, 0.41, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.84, 0.82, 0.22, 40]} />
        <meshStandardMaterial color={PALETTE.patty} roughness={0.9} />
      </mesh>

      {/* Melted Burnished-Gold Cheese Layer */}
      <mesh
        position={[0, 0.545, 0]}
        rotation={[0, Math.PI / 5, 0]}
        castShadow
      >
        <boxGeometry args={[1.24, 0.055, 1.24]} />
        <meshStandardMaterial
          color={PALETTE.cheese}
          roughness={0.32}
          metalness={0.06}
        />
      </mesh>

      {/* Tomato Slice */}
      <mesh position={[0, 0.61, 0]} castShadow>
        <cylinderGeometry args={[0.74, 0.74, 0.08, 40]} />
        <meshStandardMaterial color={PALETTE.tomato} roughness={0.36} />
      </mesh>

      {/* Crisp Lettuce Ring (organic overlapping lobes) */}
      <group position={[0, 0.69, 0]}>
        {lettuceAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.68, idx % 2 === 0 ? 0.01 : -0.02, Math.sin(angle) * 0.68]}
            rotation={[0.15 * Math.sin(angle), -angle, 0.22]}
            scale={[0.28, 0.055, 0.24]}
            castShadow
          >
            <sphereGeometry args={[1, 14, 10]} />
            <meshStandardMaterial color={PALETTE.lettuce} roughness={0.62} />
          </mesh>
        ))}
      </group>

      {/* Top Sesame Dome Bun */}
      <group position={[0, 0.74, 0]}>
        <mesh scale={[1, 0.58, 1]} castShadow receiveShadow>
          <sphereGeometry args={[0.8, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
          <meshStandardMaterial
            color={PALETTE.bun}
            roughness={0.56}
            metalness={0.02}
          />
        </mesh>
        {/* Flat bottom closure inside dome */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.8, 40]} />
          <meshStandardMaterial color={PALETTE.bunDeep} roughness={0.78} />
        </mesh>

        {/* Cream Sesame Seeds */}
        {sesameSeeds.map((seed, idx) => (
          <mesh
            key={idx}
            position={seed.pos}
            rotation={seed.rot}
            scale={[0.045, 0.018, 0.026]}
          >
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color={PALETTE.cream} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Snacks: Minimalist Ceramic Cafe Platter, Golden Bites & Dip Ramekin    */
/* -------------------------------------------------------------------------- */

function SnacksPlatterModel() {
  const geometries = useMemo(() => {
    const platterPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.95, 0.0),
      new THREE.Vector2(1.06, 0.05),
      new THREE.Vector2(1.36, 0.16),
      new THREE.Vector2(1.39, 0.22),
      new THREE.Vector2(1.32, 0.24),
      new THREE.Vector2(1.02, 0.12),
      new THREE.Vector2(0.0, 0.12),
    ];
    const platterGeo = new THREE.LatheGeometry(platterPoints, 64);

    const ramekinPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.32, 0.28),
      new THREE.Vector2(0.33, 0.34),
      new THREE.Vector2(0.28, 0.34),
      new THREE.Vector2(0.22, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    const ramekinGeo = new THREE.LatheGeometry(ramekinPoints, 36);

    return { platterGeo, ramekinGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.platterGeo.dispose();
      geometries.ramekinGeo.dispose();
    };
  }, [geometries]);

  const wedges = useMemo(
    () => [
      { pos: [-0.46, 0.23, -0.22] as [number, number, number], rot: [0.1, 0.4, 0.22] as [number, number, number] },
      { pos: [-0.28, 0.28, -0.34] as [number, number, number], rot: [-0.25, 0.85, 0.38] as [number, number, number] },
      { pos: [-0.56, 0.22, 0.08] as [number, number, number], rot: [0.18, -0.35, -0.2] as [number, number, number] },
      { pos: [-0.32, 0.32, -0.02] as [number, number, number], rot: [0.42, 0.12, -0.28] as [number, number, number] },
      { pos: [-0.14, 0.24, 0.22] as [number, number, number], rot: [-0.12, 0.72, 0.24] as [number, number, number] },
      { pos: [-0.42, 0.36, 0.2] as [number, number, number], rot: [0.3, -0.6, 0.48] as [number, number, number] },
      { pos: [-0.08, 0.29, -0.28] as [number, number, number], rot: [-0.22, -0.2, 0.32] as [number, number, number] },
    ],
    []
  );

  return (
    <group position={[0, -0.28, 0]}>
      {/* Minimalist Ceramic Platter */}
      <mesh geometry={geometries.platterGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={PALETTE.cream}
          roughness={0.22}
          metalness={0.04}
        />
      </mesh>
      {/* Platter Gold Rim Accent */}
      <mesh position={[0, 0.228, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.355, 0.015, 12, 64]} />
        <meshStandardMaterial
          color={PALETTE.gold}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Crisp Golden Snack Wedges / Fries */}
      {wedges.map((w, idx) => (
        <mesh key={idx} position={w.pos} rotation={w.rot} castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.13, 0.16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? PALETTE.fryGold : PALETTE.gold}
            roughness={0.58}
            metalness={0.06}
          />
        </mesh>
      ))}

      {/* Crispy Triangle Nachos / Bites */}
      {[
        { pos: [0.18, 0.21, 0.48] as [number, number, number], rot: [-0.25, 0.5, 0.15] as [number, number, number] },
        { pos: [0.46, 0.27, 0.36] as [number, number, number], rot: [0.3, -0.4, -0.2] as [number, number, number] },
        { pos: [0.32, 0.34, 0.52] as [number, number, number], rot: [-0.15, 1.1, 0.3] as [number, number, number] },
      ].map((bite, idx) => (
        <mesh key={idx} position={bite.pos} rotation={bite.rot} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.045, 3]} />
          <meshStandardMaterial color={PALETTE.nachoGold} roughness={0.62} />
        </mesh>
      ))}

      {/* Ceramic Dipping Ramekin */}
      <group position={[0.48, 0.12, -0.24]}>
        <mesh geometry={geometries.ramekinGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={PALETTE.creamWarm}
            roughness={0.22}
            metalness={0.05}
          />
        </mesh>
        <mesh position={[0, 0.335, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.305, 0.011, 10, 40]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Rich spiced tomato dip */}
        <mesh position={[0, 0.285, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.275, 32]} />
          <meshPhysicalMaterial
            color={PALETTE.tomato}
            roughness={0.18}
            clearcoat={0.75}
            clearcoatRoughness={0.12}
          />
        </mesh>
      </group>

      {/* Subtle Fresh Herb Leaf */}
      <mesh
        position={[0.12, 0.18, 0.04]}
        rotation={[0.2, 0.6, -0.15]}
        scale={[0.12, 0.02, 0.24]}
        castShadow
      >
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color={PALETTE.mint} roughness={0.5} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Interactive Scene Rig                                                */
/* -------------------------------------------------------------------------- */

function CafeSceneRig({
  activeCategory,
  scrollProgress = 0,
}: {
  activeCategory: MenuCategoryId;
  scrollProgress: number;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const clamped = Math.max(0, Math.min(1, scrollProgress));

  useFrame((_, rawDelta) => {
    const rig = rigRef.current;
    if (!rig) return;
    const dt = Math.min(rawDelta, 0.05);
    const alpha = 1 - Math.exp(-5.0 * dt);

    // Weighted Y-axis spin driven smoothly by scrollProgress (no idle bounce)
    const targetRotY = clamped * Math.PI * 3;
    const targetRotX = 0.2 + Math.sin(clamped * Math.PI * 2) * 0.06;

    rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, targetRotY, alpha);
    rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, targetRotX, alpha);
  });

  return (
    <>
      {/* Soft, warm studio lighting */}
      <ambientLight intensity={0.65} color="#FFF7EC" />
      <hemisphereLight args={["#FFF4E0", "#5C402C", 0.55]} />
      <directionalLight
        position={[4, 6, 4.5]}
        intensity={2.1}
        color="#FFF0D4"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      {/* Subtle burnished gold rim light */}
      <directionalLight
        position={[-4.5, 2.5, -3.5]}
        intensity={1.15}
        color="#C6922B"
      />
      <pointLight position={[0, 3, -3]} intensity={0.55} color="#FFE7BE" />

      {/* Zero-network procedural studio reflections for crisp ceramic & metallic gold */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#FFF3DC"
          position={[0, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[10, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#C6922B"
          position={[-5, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.2}
          color="#FAF6F0"
          position={[5, 3, 2]}
          scale={5}
        />
      </Environment>

      {/* Weighted rotating showcase group */}
      <group ref={rigRef} rotation={[0.2, 0, 0]}>
        <CategoryModelSlot active={activeCategory === "hot-beverages"}>
          <CappuccinoCupModel />
        </CategoryModelSlot>
        <CategoryModelSlot active={activeCategory === "cold-beverages"}>
          <ColdBeverageModel />
        </CategoryModelSlot>
        <CategoryModelSlot active={activeCategory === "fast-food"}>
          <BurgerModel />
        </CategoryModelSlot>
        <CategoryModelSlot active={activeCategory === "snacks"}>
          <SnacksPlatterModel />
        </CategoryModelSlot>
      </group>

      {/* Grounded real-time shadow plane (tracks scale lerp & rotation at 60fps) */}
      <mesh
        position={[0, -0.92, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[8, 8]} />
        <shadowMaterial transparent opacity={0.2} color="#2C1E16" />
      </mesh>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Exported Component                                                        */
/* -------------------------------------------------------------------------- */

export function Cafe3DShowcase({
  activeCategory,
  scrollProgress = 0,
  className = "",
}: Cafe3DShowcaseProps) {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  const fallback = <EditorialFallback activeCategory={activeCategory} />;

  return (
    <div
      className={`relative h-full w-full ${className}`}
      role="img"
      aria-label={`3D ceramic cafe showcase for ${activeCategory.replace("-", " ")}`}
    >
      {webglReady === false || contextLost ? (
        fallback
      ) : webglReady === true ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.95, 4.35], fov: 36 }}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "high-performance",
            }}
            shadows
            style={{ background: "transparent" }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
              const dom = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              dom.addEventListener("webglcontextlost", onLost, false);
              dom.addEventListener("webglcontextrestored", onRestored, false);
            }}
          >
            <CafeSceneRig
              activeCategory={activeCategory}
              scrollProgress={scrollProgress}
            />
          </Canvas>
        </SceneErrorBoundary>
      ) : null}
    </div>
  );
}
