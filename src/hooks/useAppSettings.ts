"use client";

import { useState, useEffect } from 'react';

type AppSettings = {
    lowDataMode: boolean;
    darkMode: boolean;
};

const DEFAULT_SETTINGS: AppSettings = {
    lowDataMode: false,
    darkMode: false,
};

export function useAppSettings() {
    // Initialize with false/defaults to avoid hydration mismatch
    const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
    const [mounted, setMounted] = useState(false);

    // Load settings from localStorage on mount
    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('poke-zou-app-settings');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setSettings({ ...DEFAULT_SETTINGS, ...parsed });

                // Apply dark mode immediately on load
                if (parsed.darkMode) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            } catch (e) {
                console.error("Failed to parse settings", e);
            }
        } else {
            // Optional: Check system preference if not set? 
            // For now, default to false (Light) or let media query handle it.
            // But if user explicitly toggles, we set the class.
        }
    }, []);

    const updateSetting = (key: keyof AppSettings, value: boolean) => {
        setSettings((prev) => {
            const newSettings = { ...prev, [key]: value };
            localStorage.setItem('poke-zou-app-settings', JSON.stringify(newSettings));

            // Side effects
            if (key === 'darkMode') {
                if (value) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }

            return newSettings;
        });
    };

    const clearCache = () => {
        if (confirm("キャッシュを削除しますか？\n（保存されたデータは消えません）")) {
            try {
                // In a real app, this might clear service worker caches or specific local storage keys
                // For this mock, we just mock the action safely.
                // We DON'T want to clear 'poke-zou-app-settings' ideally, but 'clear all' might imply it.
                // Let's just alert for now as requested by the UI mock.
                alert("キャッシュを削除しました");
            } catch (e) {
                console.error(e);
            }
        }
    };

    return {
        settings,
        updateSetting,
        clearCache,
        mounted
    };
}
