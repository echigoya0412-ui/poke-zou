"use client";

import { useState, useEffect } from 'react';

type ProfileSettings = {
    nickname: string;
    avatarUrl?: string;
};

const DEFAULT_SETTINGS: ProfileSettings = {
    nickname: 'ゲストユーザー',
};

export function useProfileSettings() {
    const [profile, setProfile] = useState<ProfileSettings>(DEFAULT_SETTINGS);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('poke-zou-profile-settings');
        if (stored) {
            try {
                setProfile({ ...DEFAULT_SETTINGS, ...JSON.parse(stored) });
            } catch (e) {
                console.error("Failed to parse profile settings", e);
            }
        }
    }, []);

    const updateNickname = (name: string) => {
        setProfile(prev => {
            const newProfile = { ...prev, nickname: name };
            localStorage.setItem('poke-zou-profile-settings', JSON.stringify(newProfile));
            return newProfile;
        });
    };

    const updateAvatar = (url: string) => {
        setProfile(prev => {
            const newProfile = { ...prev, avatarUrl: url };
            try {
                localStorage.setItem('poke-zou-profile-settings', JSON.stringify(newProfile));
            } catch (e) {
                console.error("Failed to save avatar (likely too large)", e);
                alert("画像の保存に失敗しました。サイズが大きすぎる可能性があります。");
                return prev;
            }
            return newProfile;
        });
    };

    return { profile, updateNickname, updateAvatar, mounted };
}
