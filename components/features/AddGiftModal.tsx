"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Star, Bell, Circle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { GiftType } from "@/types";

interface AddGiftModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (gift: { message: string; author: string; type: GiftType; color: string }) => void;
}

const COLORS = [
    "#C41E3A", // Red
    "#D4AF37", // Gold
    "#F8F5E6", // White
    "#3B82F6", // Blue
    "#8B5CF6", // Purple
    "#EC4899", // Pink
];

const TYPES: { id: GiftType; icon: any; label: string }[] = [
    { id: 'box', icon: Gift, label: 'Gift' },
    { id: 'star', icon: Star, label: 'Star' },
    { id: 'bell', icon: Bell, label: 'Bell' },
    { id: 'ornament', icon: Circle, label: 'Ball' },
];

export function AddGiftModal({ isOpen, onClose, onSubmit }: AddGiftModalProps) {
    const [message, setMessage] = useState("");
    const [author, setAuthor] = useState("");
    const [selectedType, setSelectedType] = useState<GiftType>("box");
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        onSubmit({
            message,
            author,
            type: selectedType,
            color: selectedColor,
        });

        // Reset form
        setMessage("");
        setAuthor("");
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto w-full max-w-md h-fit p-6 bg-[#0F2F21] border border-gold/30 rounded-2xl shadow-2xl z-50"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-serif text-gold">Make a Wish</h2>
                            <button onClick={onClose} className="text-snow/60 hover:text-snow">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Message Input */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    maxLength={140}
                                    placeholder="Wishing you joy and peace..."
                                    className="w-full h-24 p-3 rounded-lg bg-black/20 border border-gold/20 text-snow placeholder:text-snow/30 focus:outline-none focus:border-gold/50 resize-none"
                                    required
                                />
                                <div className="text-right text-xs text-snow/40 mt-1">
                                    {message.length}/140
                                </div>
                            </div>

                            {/* Author Input */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    Your Name (Optional)
                                </label>
                                <input
                                    type="text"
                                    value={author}
                                    onChange={(e) => setAuthor(e.target.value)}
                                    placeholder="Anonymous"
                                    className="w-full p-3 rounded-lg bg-black/20 border border-gold/20 text-snow placeholder:text-snow/30 focus:outline-none focus:border-gold/50"
                                />
                            </div>

                            {/* Type Selection */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    Shape
                                </label>
                                <div className="flex gap-4">
                                    {TYPES.map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => setSelectedType(t.id)}
                                            className={cn(
                                                "flex-1 p-3 rounded-lg border border-transparent transition-all flex flex-col items-center gap-2",
                                                selectedType === t.id ? "bg-white/10 border-gold" : "hover:bg-white/5"
                                            )}
                                        >
                                            <t.icon size={24} className={selectedType === t.id ? "text-gold" : "text-snow/60"} />
                                            <span className="text-xs text-snow/60">{t.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Color Selection */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    Color
                                </label>
                                <div className="flex gap-3">
                                    {COLORS.map((c) => (
                                        <button
                                            key={c}
                                            type="button"
                                            onClick={() => setSelectedColor(c)}
                                            className={cn(
                                                "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                                                selectedColor === c ? "border-white scale-110" : "border-transparent"
                                            )}
                                            style={{ backgroundColor: c }}
                                            aria-label={`Select color ${c}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-gold to-gold-light text-tree-green font-bold text-lg rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                            >
                                Hang on Tree
                            </button>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
