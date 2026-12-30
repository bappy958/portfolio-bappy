"use client";
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Mesh, Group, MathUtils } from "three";

const aspect = 449 / 483;
const height = 2.6;
const width = height * aspect;

const particleCount = 120;
const particleData = (() => {
  const arr = [];
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.6 + Math.random() * 1.4;
    arr.push({
      x: Math.cos(angle) * radius,
      y: Math.random() * 2 - 1,
      z: Math.sin(angle) * radius - 0.5,
      speed: 0.2 + Math.random() * 0.4,
      size: 0.02 + Math.random() * 0.03,
    });
  }
  return arr;
})();

interface Portrait3DProps {
  reduced: boolean;
  mobile: boolean;
}

export default function Portrait3D({ reduced, mobile }: Portrait3DProps) {
  const groupRef = useRef<Group>(null);
  const portraitRef = useRef<Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const portraitTexture = useTexture("/images/bappy-profile.png");

  const rings = mobile ? 2 : 3;
  const particles = mobile ? particleData.slice(0, 40) : particleData;

  useFrame((state) => {
    if (!groupRef.current || reduced) return;
    target.current.x += (mouse.current.x - target.current.x) * 0.05;
    target.current.y += (mouse.current.y - target.current.y) * 0.05;

    const group = groupRef.current;
    group.rotation.y = MathUtils.lerp(group.rotation.y, target.current.x * 0.25, 0.08);
    group.rotation.x = MathUtils.lerp(group.rotation.x, -target.current.y * 0.15, 0.08);

    const t = state.clock.elapsedTime;
    group.position.y = Math.sin(t * 0.6) * 0.08;
    group.position.z = Math.cos(t * 0.4) * 0.05;

    if (portraitRef.current) {
      portraitRef.current.position.z = Math.sin(t * 0.8) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, -1.4, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial color="#050816" opacity={0.6} transparent />
      </mesh>

      <mesh ref={portraitRef} position={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={portraitTexture}
          transparent
          alphaTest={0.05}
          side={2}
          emissive="#00f5ff"
          emissiveIntensity={0.05}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0, 0, -0.3]}>
        <planeGeometry args={[width + 0.6, height + 0.6]} />
        <meshBasicMaterial color="#00f5ff" opacity={0.08} transparent />
      </mesh>

      {Array.from({ length: rings }).map((_, i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 6]}>
          <mesh>
            <torusGeometry args={[1.6 + i * 0.25, 0.015, 16, 128]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#00f5ff" : "#8b5cf6"} opacity={0.35} transparent />
          </mesh>
        </group>
      ))}

      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#00f5ff" : i % 3 === 1 ? "#8b5cf6" : "#ffffff"}
            opacity={0.6}
            transparent
          />
        </mesh>
      ))}

      {[
        { label: "React", pos: [-1.9, 1.2, 0.3] },
        { label: "Node.js", pos: [2.0, 0.8, 0.2] },
        { label: "MongoDB", pos: [-1.7, -1.3, 0.4] },
        { label: "Next.js", pos: [1.8, -1.0, 0.3] },
      ].map((t) => (
        <group key={t.label} position={[t.pos[0], t.pos[1], t.pos[2]]}>
          <mesh>
            <planeGeometry args={[0.9, 0.32]} />
            <meshBasicMaterial color="#050816" opacity={0.7} transparent />
          </mesh>
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[0.85, 0.28]} />
            <meshBasicMaterial color="#00f5ff" opacity={0.12} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}
