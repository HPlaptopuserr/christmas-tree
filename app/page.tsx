"use client";

import { Snowfall } from "@/components/layout/Snowfall";
import { VirtualTree } from "@/components/tree/VirtualTree";
import { AddGiftModal } from "@/components/features/AddGiftModal";
import { useState } from "react";
import { useGifts } from "@/hooks/useGifts";
import type { GiftType } from "@/types";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);
  const [pendingGift, setPendingGift] = useState<{ message: string; author: string; type: GiftType; color: string } | null>(null);

  const { gifts, addGift } = useGifts();

  const handleModalSubmit = (data: { message: string; author: string; type: GiftType; color: string }) => {
    setPendingGift(data);
    setIsModalOpen(false);
    setIsPlacing(true); // Enter placement mode
  };

  const handlePlaceGift = async (position: [number, number, number]) => {
    if (!pendingGift) return;

    await addGift({
      ...pendingGift,
      position
    });

    setIsPlacing(false);
    setPendingGift(null);
  };

  return (
    <main className="h-screen w-screen relative overflow-hidden bg-background">
      <Snowfall />

      {/* 3D Tree Layer - Full Screen */}
      <div className="absolute inset-0 z-10">
        <VirtualTree
          gifts={gifts}
          isPlacing={isPlacing}
          onPlace={isPlacing ? handlePlaceGift : undefined}
        />
      </div>

      {/* Header Layer - Floats on top */}
      <div className={`absolute top-0 left-0 w-full z-20 text-center pt-8 pb-4 transition-opacity duration-300 pointer-events-none ${isPlacing ? 'opacity-20' : 'opacity-100'} bg-gradient-to-b from-background/80 to-transparent`}>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-gold tracking-wide drop-shadow-md mb-2">
          Баярын Мод
        </h1>
        <p className="text-snow/80 text-lg md:text-xl font-light">
          Баярын мессежээрээ бидний хуваалцсан гацуур модыг чимэглээрэй
        </p>
      </div>

      {/* Floating Action Button */}
      {!isPlacing && (
        <div className="fixed bottom-8 right-8 z-50">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-holiday-red hover:bg-holiday-red-dark text-snow font-bold py-4 px-8 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span className="text-xl">+</span> Бэлэг оруулах
          </button>
        </div>
      )}

      {/* Cancel Placement Button */}
      {isPlacing && (
        <div className="fixed bottom-8 center z-50 animate-in fade-in slide-in-from-bottom-4">
          <button
            onClick={() => { setIsPlacing(false); setPendingGift(null); }}
            className="bg-black/50 hover:bg-black/70 text-white px-6 py-3 rounded-full backdrop-blur-md border border-white/20 transition-all"
          >
            Бэлэг болиуулах
          </button>
        </div>
      )}

      <AddGiftModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
      />
    </main>
  );
}
