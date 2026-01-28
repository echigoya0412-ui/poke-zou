import { useState, useEffect } from "react";

const STORAGE_KEY = "pokezou_favorites";

export interface FavoriteItem {
    id: string; // Recipe ID or Title if dynamic
    title: string;
    description: string;
    image?: string;
    addedAt: number;
}

export function useFavorites() {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            setFavorites(JSON.parse(stored));
        }
        setIsLoaded(true);
    }, []);

    const saveToStorage = (items: FavoriteItem[]) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        setFavorites(items);
    };

    const addFavorite = (item: Omit<FavoriteItem, "addedAt">) => {
        const newItem = { ...item, addedAt: Date.now() };
        const exists = favorites.some(f => f.id === item.id);
        if (!exists) {
            saveToStorage([newItem, ...favorites]);
        }
    };

    const removeFavorite = (id: string) => {
        const newItems = favorites.filter(f => f.id !== id);
        saveToStorage(newItems);
    };

    const isFavorite = (id: string) => {
        return favorites.some(f => f.id === id);
    };

    const toggleFavorite = (item: Omit<FavoriteItem, "addedAt">) => {
        if (isFavorite(item.id)) {
            removeFavorite(item.id);
        } else {
            addFavorite(item);
        }
    };

    return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite, isLoaded };
}
