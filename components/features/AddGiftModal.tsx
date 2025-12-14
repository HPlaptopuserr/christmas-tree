"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Star, Bell, Circle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { GiftType, WishCategory } from "@/types";

interface AddGiftModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (gift: { message: string; author: string; type: GiftType; color: string; category: WishCategory }) => void;
}

const CATEGORIES: { id: WishCategory; label: string; color: string; description: string }[] = [
    { id: 'hope', label: 'Hope', color: '#06b6d4', description: 'For a brighter future' },
    { id: 'gratitude', label: 'Gratitude', color: '#f59e0b', description: 'For what we have' },
    { id: 'love', label: 'Love', color: '#ec4899', description: 'For those we cherish' },
    { id: 'dream', label: 'Dream', color: '#8b5cf6', description: 'For big aspirations' },
    { id: 'regret', label: 'Let Go', color: '#94a3b8', description: 'Releasing the past' },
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
    const [selectedCategory, setSelectedCategory] = useState<WishCategory>("hope");

    const activeColor = CATEGORIES.find(c => c.id === selectedCategory)?.color || '#ffffff';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        onSubmit({
            message,
            author,
            type: selectedType,
            color: activeColor, // Color is now derived from category
            category: selectedCategory,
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
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto w-full max-w-md h-fit max-h-[90vh] overflow-y-auto p-6 bg-[#0F2F21] border border-gold/30 rounded-2xl shadow-2xl z-50 scroller"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-serif text-gold">Make a Wish</h2>
                            <button onClick={onClose} className="text-snow/60 hover:text-snow">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Category Selection */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    What is your wish about?
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {CATEGORIES.map((cat) => (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={cn(
                                                "p-3 rounded-lg text-left border transition-all",
                                                selectedCategory === cat.id
                                                    ? "bg-white/10 border-white/50"
                                                    : "bg-transparent border-white/10 hover:bg-white/5"
                                            )}
                                        >
                                            <div className="font-bold flex items-center gap-2" style={{ color: cat.color }}>
                                                {cat.label}
                                            </div>
                                            <div className="text-xs text-snow/50">{cat.description}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Message Input */}
                            <div>
                                <label className="block text-sm font-medium text-snow/80 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    maxLength={140}
                                    placeholder="I wish for..."
                                    className="w-full h-24 p-3 rounded-lg bg-black/20 border border-gold/20 text-snow placeholder:text-snow/30 focus:outline-none focus:border-gold/50 resize-none transition-colors"
                                    style={{ borderColor: activeColor }}
                                    required
                                />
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
                                                selectedType === t.id ? "bg-white/10" : "hover:bg-white/5"
                                            )}
                                            style={{ borderColor: selectedType === t.id ? activeColor : 'transparent' }}
                                        >
                                            <t.icon size={24} className={selectedType === t.id ? "" : "text-snow/60"} style={{ color: selectedType === t.id ? activeColor : undefined }} />
                                            <span className="text-xs text-snow/60">{t.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 text-tree-green font-bold text-lg rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                                style={{ backgroundColor: activeColor }}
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
