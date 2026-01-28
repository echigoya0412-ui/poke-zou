"use client";

import React, { useState } from 'react';
import { usePremium } from '@/context/PremiumContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import PremiumModal from './PremiumModal';

export default function PremiumBanner() {
    const { isPremium } = usePremium();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (isPremium) return null;

    return (
        <>
            <div
                className="mx-4 my-4 p-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-xl text-white relative overflow-hidden cursor-pointer group"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 group-hover:opacity-30 transition-opacity"></div>

                <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-500/20 rounded-lg">
                            <Sparkles className="w-6 h-6 text-amber-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg leading-tight">Premiumで制限解除</h3>
                            <p className="text-gray-400 text-xs mt-0.5">AI機能使い放題・リッチレシピ</p>
                        </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-amber-400 transition-colors" />
                </div>
            </div>

            <PremiumModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
