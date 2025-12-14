import { useState, useEffect } from "react";
import { collection, onSnapshot, addDoc, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Gift, GiftType, WishCategory } from "@/types";

export function useGifts() {
    const [gifts, setGifts] = useState<Gift[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(
            collection(db, "gifts"),
            orderBy("createdAt", "desc"),
            limit(100)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const giftData: Gift[] = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            } as Gift));
            // Reverse to render oldest first (bottom layers) if desired, 
            // or just render as is. But for z-index stacking, we might want newer on top?
            // Actually standard map order is fine, newly added will be handled by UI.
            setGifts(giftData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const addGift = async (data: { message: string; author: string; type: GiftType; color: string; category: WishCategory; position?: [number, number, number] }) => {
        try {
            // Use provided position or random fallback (should be provided by UI mostly)
            const position = data.position || [
                (Math.random() - 0.5) * 3,
                1 + Math.random() * 2,
                (Math.random() - 0.5) * 3
            ];

            await addDoc(collection(db, "gifts"), {
                ...data, // now includes category
                reactions: { love: 0, support: 0, energy: 0, calm: 0 },
                position,
                rotation: [Math.random() * 0.5, Math.random() * Math.PI * 2, Math.random() * 0.5],
                createdAt: Date.now(),
            });
            return true;
        } catch (error) {
            console.error("Error adding gift: ", error);
            return false;
        }
    };

    return { gifts, loading, addGift };
}
