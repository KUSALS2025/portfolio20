"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

const skills = [
    "Next.js", "React", "Three.js", "TypeScript", "Node.js", "Tailwind", "GSAP", "Figma",
    "MongoDB", "AWS", "Framer", "Git", "Python", "C++", "Electronics", "IoT"
];

function Word({ children, position }: { children: string; position: THREE.Vector3 }) {
    const fontUrl = "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"; // Inter Bold
    const ref = useRef<THREE.Mesh>(null);

    useFrame(({ camera }) => {
        if (!ref.current) return;
        // Make text look at camera always
        ref.current.quaternion.copy(camera.quaternion);
        // Subtle float
        ref.current.position.y += Math.sin(Date.now() / 1000 + position.x) * 0.002;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Text
                ref={ref}
                font={fontUrl}
                fontSize={0.5}
                color="#e2e8f0"
                position={position}
                anchorX="center"
                anchorY="middle"
                characters="abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+"
            >
                {children}
                <meshStandardMaterial color="#e2e8f0" emissive="#7000df" emissiveIntensity={0.2} toneMapped={false} />
            </Text>
        </Float>
    );
}

function Cloud({ count = 4, radius = 20 }) {
    // Create a cloud of words in a spherical distribution
    const words = useMemo(() => {
        const temp = [];
        const spherical = new THREE.Spherical();
        const phiSpan = Math.PI / (count + 1);
        const thetaSpan = (Math.PI * 2) / count;

        for (let i = 0; i < skills.length; i++) {
            // Simple random distribution on sphere surface
            const phi = Math.acos(-1 + (2 * i) / skills.length);
            const theta = Math.sqrt(skills.length * Math.PI) * phi;

            const vec = new THREE.Vector3();
            vec.setFromSphericalCoords(4, phi, theta);
            temp.push({ pos: vec, word: skills[i] });
        }
        return temp;
    }, [count, radius]);

    const groupRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.001;
            groupRef.current.rotation.x += 0.001;
        }
    });

    return (
        <group ref={groupRef}>
            {words.map((item, i) => (
                <Word key={i} position={item.pos}>{item.word}</Word>
            ))}
        </group>
    );
}

export default function SkillScene() {
    return (
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }} gl={{ antialias: true, alpha: true }}>
            <fog attach="fog" args={["#030014", 10, 25]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} color="#00f3ff" intensity={2} />

            <Cloud />

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </Canvas>
    );
}
