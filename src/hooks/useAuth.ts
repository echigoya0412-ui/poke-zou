"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { signInAnonymously, onAuthStateChanged, User } from "firebase/auth";

export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setLoading(false);
            } else {
                // Auto sign-in anonymously if no user
                try {
                    await signInAnonymously(auth);
                    // onAuthStateChanged will trigger again with the new user
                } catch (error: any) {
                    console.error("Anonymous auth failed", error);
                    setError(error);
                    setLoading(false);
                }
            }
        });

        return () => unsubscribe();
    }, []);

    return { user, loading, error };
}
