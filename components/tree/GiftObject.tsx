"use client";

import { useMemo, useRef, useState } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Gift, Star, Bell, Circle } from "lucide-react";
import type { Gift as GiftType } from "@/types";

const iconMap = {
    box: Gift,
    star: Star,
    bell: Bell,
    ornament: Circle,
};

export function GiftObject({ data }: { data: GiftType }) {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);

    // Random slight rotation for variety
    const initialRotation = useMemo(() => [
        Math.random() * 0.5,
        Math.random() * Math.PI * 2,
        Math.random() * 0.5
    ], []);

    useFrame((state) => {
        if (meshRef.current) {
            // Gentle bobbing
            meshRef.current.position.y = data.position[1] + Math.sin(state.clock.getElapsedTime() + parseInt(data.id, 36)) * 0.05;
        }
    });

    const Icon = iconMap[data.type] || Gift;

    return (
        <group
            ref={meshRef}
            position={data.position}
            rotation={new THREE.Euler(...(data.rotation || [0, 0, 0]))}
        >
            {/* 
         Using an HTML Billboard for the icon is cleaner than loading 3D models for now,
         and keeps the "flat icon" aesthetic within 3D space which acts as a nice stylistic choice.
         Alternatively, we could use simple geometry (Box, Sphere) with colors.
         Let's stick to the styling we had but in 3D space using <Html>.
      */}
            <Html
                transform
                occlude
                distanceFactor={4}
                style={{ transition: 'all 0.2s', opacity: 1, transform: hovered ? 'scale(1.2)' : 'scale(1)' }}
            >
                <div
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                >
                    <div
                        className="p-2 rounded-full shadow-lg bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/20"
                        style={{ color: data.color }}
                    >
                        <Icon size={32} fill={data.type === 'star' || data.type === 'ornament' ? "currentColor" : "none"} />
                    </div>

                    {/* Tooltip */}
                    {hovered && (
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-3 rounded-xl bg-white/95 text-tree-green text-sm shadow-xl z-50 pointer-events-none">
                            <p className="font-serif italic text-gray-800 line-clamp-4">
                                "{data.message}"
                            </p>
                            {data.author && (
                                <p className="mt-2 text-xs font-bold text-right text-gray-500">
                                    — {data.author}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </Html>

            {/* Invisible mesh for raycasting/occlusion if needed, though Html occlude handles visibility */}
        </group>
    );
}
