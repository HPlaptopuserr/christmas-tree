"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { TreeModel } from "./TreeModel";
import { Suspense, useState, useRef } from "react";
import { GiftObject } from "./GiftObject";
import type { Gift } from "@/types";
import * as THREE from "three";

interface SceneProps {
    gifts?: Gift[];
    onGiftPlace?: (point: [number, number, number]) => void;
    placingMode?: boolean;
}

function Scene({ gifts = [], onGiftPlace, placingMode }: SceneProps) {
    const [hovered, setHover] = useState(false);
    const groupRef = useRef<THREE.Group>(null);

    // Apply sway animation to the entire group (tree + gifts)
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
        }
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <group
                ref={groupRef}
                onPointerOver={() => placingMode && setHover(true)}
                onPointerOut={() => placingMode && setHover(false)}
            >
                <TreeModel onPlace={onGiftPlace} isPlacing={placingMode} />
                {gifts.map((gift) => (
                    <GiftObject key={gift.id} data={gift} />
                ))}
                {/* Helper for placement visualization - maybe a ghost cursor later */}
            </group>

            <ContactShadows position={[0, -1.2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} color="#05100B" />
            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.8} enablePan={false} />
            <Environment preset="night" />
        </>
    );
}

export function VirtualTree({ gifts, onPlace, isPlacing }: { gifts?: Gift[], onPlace?: (pos: [number, number, number]) => void, isPlacing?: boolean }) {
    return (
        <div className="w-full h-full touch-none">
            <Canvas shadows camera={{ position: [0, 1.5, 5], fov: 50 }}>
                <Suspense fallback={null}>
                    <Scene gifts={gifts} onGiftPlace={onPlace} placingMode={isPlacing} />
                </Suspense>
            </Canvas>
            {isPlacing && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse pointer-events-none z-10">
                    Tap on the tree to place your gift
                </div>
            )}
        </div>
    );
}
