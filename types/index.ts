export type GiftType = 'box' | 'star' | 'bell' | 'ornament';

export interface Gift {
    id: string;
    message: string;
    author?: string; // Optional name
    type: GiftType;
    color: string; // Hex code or tailwind class
    position: [number, number, number]; // [x, y, z]
    rotation?: [number, number, number]; // [x, y, z] Euler angles
    createdAt: number;
}
