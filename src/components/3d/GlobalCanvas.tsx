"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment, Preload } from "@react-three/drei";

export default function GlobalCanvas({ children }: { children: React.ReactNode }) {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 1.5]} // Optimization for performance
            >
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    {children}
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
}
