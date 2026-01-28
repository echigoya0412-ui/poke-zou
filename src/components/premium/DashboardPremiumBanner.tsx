"use client";

import React, { useState } from 'react';
import { usePremium } from '@/context/PremiumContext';
import { ChefHat, ChevronRight } from 'lucide-react';
import PremiumModal from './PremiumModal';

export default function DashboardPremiumBanner() {
    const { isPremium } = usePremium();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // If already premium, maybe we don't show this, or show a simplified "Status: Premium" version.
    // Generally upsells hide after purchase.
    if (isPremium) return null;

    return (
        <>
            <div
                onClick={() => setIsModalOpen(true)}
                className="mx-0 mt-0 mb-6 bg-[#2c1f18] p-4 flex items-center justify-between cursor-pointer active:opacity-90 transition-opacity"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#3d2b22] border border-[#5c4033] flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                        <h3 className="text-amber-500 font-bold text-sm">プレミアムサービス</h3>
                        <p className="text-gray-400 text-xs mt-0.5">糖質オフ献立や栄養成分表示が見放題！</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
            </div>

            <PremiumModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
