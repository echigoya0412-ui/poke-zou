"use client";

import React from 'react';
import { usePremium } from '@/context/PremiumContext';
import { X, Check, Star, Zap } from 'lucide-react';

interface PremiumModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PremiumModal({ isOpen, onClose }: PremiumModalProps) {
    const { upgrade, isPremium } = usePremium();

    if (!isOpen) return null;

    const handleUpgrade = () => {
        upgrade();
        // In a real app, we'd wait for payment. Here we just close after a brief delay or immediately.
        // We could add a confetti effect here if we had a library, but simplest is just done.
        alert("プレミアム会員になりました！");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-zinc-800 rounded-full hover:bg-gray-200 transition-colors z-10"
                >
                    <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <div className="bg-gradient-to-br from-amber-300 to-orange-500 p-8 text-white text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Star className="w-32 h-32" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
                        <Star className="w-8 h-8 fill-white" />
                        Poke-Zou Premium
                    </h2>
                    <p className="text-amber-50 font-medium">料理をもっと楽しく、便利に。</p>
                </div>

                <div className="p-6">
                    <div className="space-y-4 mb-8">
                        <FeatureRow title="AIレシピ提案" free="1日3回" premium="無制限" />
                        <FeatureRow title="食材スキャン" free="1日5回" premium="無制限" />
                        <FeatureRow title="リッチコンテンツ" free="一部のみ" premium="全レシピ解放" />
                        <FeatureRow title="広告" free="あり" premium="なし" />
                    </div>

                    <div className="text-center mb-6">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">月額プラン</p>
                        <div className="flex items-baseline justify-center gap-1">
                            <span className="text-4xl font-bold text-gray-900 dark:text-white">¥480</span>
                            <span className="text-gray-500">/月</span>
                        </div>
                    </div>

                    <button
                        onClick={handleUpgrade}
                        disabled={isPremium}
                        className={`w-full py-4 rounded-full font-bold text-lg shadow-lg transform transition-all active:scale-95 ${isPremium
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-gradient-to-r from-amber-400 to-orange-600 text-white hover:shadow-orange-500/30"
                            }`}
                    >
                        {isPremium ? "現在プレミアム会員です" : "プレミアムに登録する"}
                    </button>

                    {!isPremium && (
                        <p className="text-center text-xs text-gray-400 mt-4">
                            いつでもキャンセル可能です。
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

function FeatureRow({ title, free, premium }: { title: string, free: string, premium: string }) {
    return (
        <div className="flex items-center justify-between text-sm py-2 border-b border-gray-100 dark:border-zinc-800 last:border-0">
            <span className="font-medium text-gray-700 dark:text-gray-300 w-1/3">{title}</span>
            <span className="text-gray-400 w-1/4 text-center">{free}</span>
            <span className="font-bold text-orange-500 w-1/3 text-right flex items-center justify-end gap-1">
                <Zap className="w-3 h-3" /> {premium}
            </span>
        </div>
    );
}
