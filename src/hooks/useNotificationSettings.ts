"use client";

import { useState, useEffect } from 'react';

type NotificationSettings = {
    newRecipes: boolean;
    recommendations: boolean;
    updates: boolean;
};

const DEFAULT_SETTINGS: NotificationSettings = {
    newRecipes: true,
    recommendations: true,
    updates: false,
};

export function useNotificationSettings() {
    const [settings, setSettings] = useState<NotificationSettings>(DEFAULT_SETTINGS);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('poke-zou-notification-settings');
        if (stored) {
            try {
                setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(stored) });
            } catch (e) {
                console.error("Failed to parse notification settings", e);
            }
        }
    }, []);

    const updateSetting = (key: keyof NotificationSettings) => {
        setSettings((prev) => {
            const newSettings = { ...prev, [key]: !prev[key] };
            localStorage.setItem('poke-zou-notification-settings', JSON.stringify(newSettings));
            return newSettings;
        });
    };

    return { settings, updateSetting, mounted };
}
