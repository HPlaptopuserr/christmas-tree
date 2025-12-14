"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Float, Sparkles } from "@react-three/drei";

interface TreeModelProps {
    onPlace?: (point: [number, number, number]) => void;
    isPlacing?: boolean;
    [key: string]: any;
}

export function TreeModel({ onPlace, isPlacing, ...props }: TreeModelProps) {
    const groupRef = useRef<THREE.Group>(null);

    // Procedurally generate tree layers
    const layers = useMemo(() => {
        const layerCount = 8;
        return Array.from({ length: layerCount }).map((_, i) => {
            const t = i / (layerCount - 1); // 0 at bottom, 1 at top
            const bottomRadius = 2.2 * (1 - t * 0.8);
            const height = 1.0;
            const y = 0.5 + i * 0.6;
            const scale = 1 + Math.random() * 0.1; // Slight variation
            const color = new THREE.Color().setHSL(0.4, 0.6, 0.1 + t * 0.15); // Gradient from dark to light green
            return { pos: [0, y, 0], args: [bottomRadius, height, 16], color, scale };
        });
    }, []);

    const handlePlacement = (e: any) => {
        if (isPlacing) {
            e.stopPropagation();
            onPlace?.([e.point.x, e.point.y, e.point.z]);
        }
    };

    return (
        <group ref={groupRef} {...props}>
            {/* Tree Layers */}
            {layers.map((layer: any, i) => (
                <mesh
                    key={i}
                    position={layer.pos}
                    scale={layer.scale}
                    onClick={handlePlacement}
                >
                    <coneGeometry args={layer.args} />
                    <meshStandardMaterial
                        color={layer.color}
                        roughness={0.8}
                        flatShading={true} // Low poly aesthetic
                    />
                </mesh>
            ))}

            {/* Trunk */}
            <mesh position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.5, 0.7, 1.5, 8]} />
                <meshStandardMaterial color="#3E2723" roughness={0.9} />
            </mesh>

            {/* Star */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <group position={[0, 5.5, 0]} rotation={[0, 0, Math.PI / 10]}>
                    <mesh>
                        <octahedronGeometry args={[0.35, 0]} />
                        <meshStandardMaterial color="#D4AF37" emissive="#F4CF5B" emissiveIntensity={2} />
                    </mesh>
                    <pointLight color="#F4CF5B" intensity={2} distance={5} decay={2} />
                </group>
            </Float>

            {/* Ambient Sparkles */}
            <Sparkles count={100} scale={6} size={3} speed={0.4} opacity={0.5} color="#F4CF5B" />
        </group>
    );
}
