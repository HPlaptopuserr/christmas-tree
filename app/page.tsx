"use client";

import { Snowfall } from "@/components/layout/Snowfall";
import { VirtualTree } from "@/components/tree/VirtualTree";
import { AddGiftModal } from "@/components/features/AddGiftModal";
import { useState } from "react";
import { useGifts } from "@/hooks/useGifts";
import type { GiftType, WishCategory } from "@/types";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);
  const [isSilentMode, setIsSilentMode] = useState(false);
  const [pendingGift, setPendingGift] = useState<{ message: string; author: string; type: GiftType; color: string; category: WishCategory } | null>(null);

  const { gifts, addGift } = useGifts();

  const handleModalSubmit = (data: { message: string; author: string; type: GiftType; color: string; category: WishCategory }) => {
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
      <div className={`absolute top-0 left-0 w-full z-20 text-center pt-8 pb-4 transition-all duration-500 pointer-events-none bg-gradient-to-b from-background/80 to-transparent ${isSilentMode ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'} ${isPlacing ? 'opacity-20' : ''}`}>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-gold tracking-wide drop-shadow-md mb-2">
          Баярын Мод
        </h1>
        <p className="text-snow/80 text-lg md:text-xl font-light">
          Баярын мессежээрээ бидний хуваалцсан гацуур модыг чимэглээрэй
        </p>
      </div>

      {/* Silent Mode Toggle */}
      {!isPlacing && (
        <button
          onClick={() => setIsSilentMode(!isSilentMode)}
          className="fixed top-8 right-8 z-50 p-3 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md text-white/50 hover:text-white transition-all cursor-pointer"
          title={isSilentMode ? "Show UI" : "Silent Mode"}
        >
          {isSilentMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>
          )}
        </button>
      )}

      {/* Floating Action Button */}
      {!isPlacing && !isSilentMode && (
        <div className="fixed bottom-8 right-8 z-50 transition-transform duration-500 animate-in slide-in-from-bottom-20">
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
