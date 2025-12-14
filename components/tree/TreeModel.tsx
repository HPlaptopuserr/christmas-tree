"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float, Sparkles } from "@react-three/drei";

export function TreeModel(props: any) {
    const groupRef = useRef<THREE.Group>(null);

    // Subtle sway animation
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
        }
    });

    return (
        <group ref={groupRef} {...props}>
            {/* Tree Layers (Cones) */}
            <mesh position={[0, 1.0, 0]}>
                <coneGeometry args={[1.4, 2.5, 8]} />
                <meshStandardMaterial color="#0F2F21" roughness={0.8} />
            </mesh>

            <mesh position={[0, 2.5, 0]}>
                <coneGeometry args={[1.0, 2.0, 8]} />
                <meshStandardMaterial color="#1A4D35" roughness={0.8} />
            </mesh>

            <mesh position={[0, 3.8, 0]}>
                <coneGeometry args={[0.7, 1.5, 8]} />
                <meshStandardMaterial color="#2E6F48" roughness={0.8} />
            </mesh>

            {/* Trunk */}
            <mesh position={[0, -0.5, 0]}>
                <cylinderGeometry args={[0.3, 0.4, 1.2]} />
                <meshStandardMaterial color="#3E2723" />
            </mesh>

            {/* Star */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh position={[0, 4.6, 0]} rotation={[0, 0, Math.PI / 10]}>
                    <octahedronGeometry args={[0.25, 0]} />
                    <meshStandardMaterial color="#D4AF37" emissive="#F4CF5B" emissiveIntensity={2} />
                </mesh>
            </Float>

            {/* Ambient Sparkles */}
            <Sparkles count={50} scale={5} size={2} speed={0.4} opacity={0.5} color="#F4CF5B" />
        </group>
    );
}
