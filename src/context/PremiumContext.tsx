"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { db } from '@/lib/firebase';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';

type UsageLimits = {
    dailyScanCount: number;
    dailyRecipeCount: number;
    lastResetDate: string; // YYYY-MM-DD
};

type PremiumContextType = {
    isPremium: boolean;
    upgrade: () => void;
    downgrade: () => void;
    usageCounts: UsageLimits;
    incrementScanCount: () => void;
    incrementRecipeCount: () => void;
    checkLimit: (feature: 'scan' | 'recipe', limit: number) => boolean;
};

const PremiumContext = createContext<PremiumContextType | undefined>(undefined);

export function PremiumProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [isPremium, setIsPremium] = useState(false);
    const [usageCounts, setUsageCounts] = useState<UsageLimits>({
        dailyScanCount: 0,
        dailyRecipeCount: 0,
        lastResetDate: new Date().toISOString().split('T')[0],
    });

    // Sync Premium Status with Firestore
    useEffect(() => {
        if (!user) return;

        const userRef = doc(db, 'users', user.uid);
        const unsubscribe = onSnapshot(userRef, (doc) => {
            if (doc.exists()) {
                const data = doc.data();
                if (data.isPremium !== undefined) {
                    setIsPremium(data.isPremium);
                }
            }
        });

        return () => unsubscribe();
    }, [user]);

    // Local Storage for Usage Counts (Keep usage local for now to reduce reads/writes, or sync later)
    useEffect(() => {
        const storedUsage = localStorage.getItem('usageCounts');
        if (storedUsage) {
            const parsed: UsageLimits = JSON.parse(storedUsage);
            const today = new Date().toISOString().split('T')[0];

            // Reset counts if it's a new day
            if (parsed.lastResetDate !== today) {
                const newUsage = { dailyScanCount: 0, dailyRecipeCount: 0, lastResetDate: today };
                setUsageCounts(newUsage);
                localStorage.setItem('usageCounts', JSON.stringify(newUsage));
            } else {
                setUsageCounts(parsed);
            }
        }
    }, []);

    const upgrade = async () => {
        setIsPremium(true); // Optimistic update
        if (user) {
            await setDoc(doc(db, 'users', user.uid), { isPremium: true }, { merge: true });
        }
    };

    const downgrade = async () => {
        setIsPremium(false); // Optimistic update
        if (user) {
            await setDoc(doc(db, 'users', user.uid), { isPremium: false }, { merge: true });
        }
    };

    const incrementScanCount = () => {
        const today = new Date().toISOString().split('T')[0];
        const newUsage = { ...usageCounts, dailyScanCount: usageCounts.dailyScanCount + 1, lastResetDate: today };
        setUsageCounts(newUsage);
        localStorage.setItem('usageCounts', JSON.stringify(newUsage));
    };

    const incrementRecipeCount = () => {
        const today = new Date().toISOString().split('T')[0];
        const newUsage = { ...usageCounts, dailyRecipeCount: usageCounts.dailyRecipeCount + 1, lastResetDate: today };
        setUsageCounts(newUsage);
        localStorage.setItem('usageCounts', JSON.stringify(newUsage));
    };

    const checkLimit = (feature: 'scan' | 'recipe', limit: number) => {
        if (isPremium) return true;

        if (feature === 'scan') {
            return usageCounts.dailyScanCount < limit;
        }
        if (feature === 'recipe') {
            return (usageCounts.dailyRecipeCount || 0) < limit;
        }
        return true;
    };

    return (
        <PremiumContext.Provider value={{ isPremium, upgrade, downgrade, usageCounts, incrementScanCount, incrementRecipeCount, checkLimit }}>
            {children}
        </PremiumContext.Provider>
    );
}

export function usePremium() {
    const context = useContext(PremiumContext);
    if (context === undefined) {
        throw new Error('usePremium must be used within a PremiumProvider');
    }
    return context;
}
