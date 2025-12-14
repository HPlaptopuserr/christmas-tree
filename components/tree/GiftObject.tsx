"use client";

import { useMemo, useRef, useState } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Gift, Star, Bell, Circle, Heart } from "lucide-react";
import type { Gift as GiftType, WishCategory } from "@/types";
import { cn } from "@/lib/utils";

const iconMap = {
    box: Gift,
    star: Star,
    bell: Bell,
    ornament: Circle,
};

const categoryMap: Record<WishCategory, string> = {
    hope: '#06b6d4',
    gratitude: '#f59e0b',
    love: '#ec4899',
    dream: '#8b5cf6',
    regret: '#94a3b8'
};

export function GiftObject({ data }: { data: GiftType }) {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);
    const [reactionCount, setReactionCount] = useState(data.reactions?.love || 0);

    // Calculate age-based brightness/opacity
    const ageFactor = useMemo(() => {
        const ageInHours = (Date.now() - data.createdAt) / (1000 * 60 * 60);
        return Math.max(0.6, 1 - (ageInHours / 48) * 0.4);
    }, [data.createdAt]);

    const color = data.color || categoryMap[data.category] || '#ffffff';

    useFrame((state) => {
        if (meshRef.current) {
            // Gentle bobbing and rotation
            meshRef.current.position.y = data.position[1] + Math.sin(state.clock.getElapsedTime() + parseInt(data.id, 36)) * 0.05;
            meshRef.current.rotation.y += 0.01;
        }
    });

    const handleReact = (e: React.MouseEvent) => {
        e.stopPropagation();
        setReactionCount(prev => prev + 1);
    };

    const renderMesh = () => {
        const scale = hovered ? 1.2 : 1;
        const materialProps = {
            color: color,
            emissive: color,
            emissiveIntensity: hovered ? 0.8 : 0.2,
            roughness: 0.2,
            metalness: 0.5,
            transparent: true,
            opacity: ageFactor
        };

        switch (data.type) {
            case 'star':
                return (
                    <mesh scale={scale} onClick={() => setHover(!hovered)} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
                        <octahedronGeometry args={[0.2, 0]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                );
            case 'bell':
                return (
                    <mesh scale={scale} onClick={() => setHover(!hovered)} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
                        <coneGeometry args={[0.15, 0.3, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                );
            case 'ornament':
                return (
                    <mesh scale={scale} onClick={() => setHover(!hovered)} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
                        <dodecahedronGeometry args={[0.18, 0]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                );
            case 'box':
            default:
                return (
                    <mesh scale={scale} onClick={() => setHover(!hovered)} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
                        <boxGeometry args={[0.25, 0.25, 0.25]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                );
        }
    };

    const Icon = iconMap[data.type] || Gift;

    return (
        <group
            ref={meshRef}
            position={data.position}
            rotation={new THREE.Euler(...(data.rotation || [0, 0, 0]))}
        >
            {renderMesh()}

            {/* Tooltip - Now floats above the 3D Object */}
            {hovered && (
                <Html position={[0, 0.5, 0]} center distanceFactor={6} zIndexRange={[100, 0]}>
                    <div className="w-56 p-4 rounded-xl bg-black/90 text-snow text-sm shadow-xl border border-white/10 backdrop-blur-xl animate-in fade-in zoom-in duration-200">
                        <p className="font-serif italic text-white/90 line-clamp-4 leading-relaxed">
                            "{data.message}"
                        </p>
                        {data.author && (
                            <p className="mt-2 text-xs font-bold text-right text-white/50">
                                — {data.author}
                            </p>
                        )}

                        {/* Interaction Bar */}
                        <div className="mt-3 pt-3 border-t border-white/10 flex justify-between items-center">
                            <div className="text-[10px] uppercase tracking-wider text-white/40 font-bold">
                                {data.category || 'WISH'}
                            </div>
                            <button
                                onClick={handleReact}
                                className="flex items-center gap-1 text-xs hover:text-pink-500 transition-colors cursor-pointer pointer-events-auto"
                            >
                                <Heart size={12} className={cn("transition-transform", reactionCount > 0 ? "fill-pink-500 text-pink-500" : "")} />
                                {reactionCount}
                            </button>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
}
