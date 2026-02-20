"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

function RotatingObject() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.getElapsedTime();
            meshRef.current.rotation.x = t * 0.2;
            meshRef.current.rotation.y = t * 0.3;
            // Mouse interaction parallax
            const mouseX = state.mouse.x * 0.5;
            const mouseY = state.mouse.y * 0.5;
            meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouseX, 0.1);
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouseY, 0.1);
        }
    });

    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            < Sphere args={[1, 64, 64]} ref={meshRef} scale={2} >
                <MeshDistortMaterial
                    color="#7000df"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.9}
                />
            </Sphere >
        </Float >
    );
}

export default function HeroScene() {
    return (
        <Canvas
            camera={{ position: [0, 0, 8], fov: 45 }}
            className="absolute inset-0 z-0"
            gl={{ antialias: true, alpha: true }}
        >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f3ff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#7000df" />

            <RotatingObject />

            <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} color="#000000" />
            <Environment preset="city" />
        </Canvas>
    );
}
