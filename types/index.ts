export type GiftType = 'box' | 'star' | 'bell' | 'ornament';
export type WishCategory = 'hope' | 'gratitude' | 'love' | 'dream' | 'regret';
export type ReactionType = 'love' | 'support' | 'energy' | 'calm';

export interface Gift {
    id: string;
    message: string;
    author?: string; // Optional name
    type: GiftType;
    category: WishCategory;
    color: string; // Hex code or tailwind class (determined by category preference or user override)
    reactions: Record<ReactionType, number>;
    position: [number, number, number]; // [x, y, z]
    rotation?: [number, number, number]; // [x, y, z] Euler angles
    createdAt: number;
}
