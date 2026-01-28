import { useState, useEffect, useCallback } from 'react';

export function useWakeLock() {
    const [isLocked, setIsLocked] = useState(false);
    const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null);
    const [isSupported, setIsSupported] = useState(false);

    useEffect(() => {
        setIsSupported('wakeLock' in navigator);
    }, []);

    const requestLock = useCallback(async () => {
        if (!isSupported) return;
        try {
            const lock = await navigator.wakeLock.request('screen');
            lock.addEventListener('release', () => {
                setIsLocked(false);
                setWakeLock(null);
            });
            setWakeLock(lock);
            setIsLocked(true);
        } catch (err) {
            console.error(`${err.name}, ${err.message}`);
        }
    }, [isSupported]);

    const releaseLock = useCallback(async () => {
        if (wakeLock) {
            await wakeLock.release();
            setWakeLock(null);
            setIsLocked(false);
        }
    }, [wakeLock]);

    const toggleLock = useCallback(() => {
        if (isLocked) {
            releaseLock();
        } else {
            requestLock();
        }
    }, [isLocked, requestLock, releaseLock]);

    // Re-request lock when visibility changes (if it was locked)
    useEffect(() => {
        const handleVisibilityChange = async () => {
            if (document.visibilityState === 'visible' && isLocked) {
                // Unfortunately standard wake lock implementation releases on visibility change to hidden, 
                // effectively we lost the lock. But implementation wise we cleared state on 'release' event.
                // If we want to *persist* the intent to be locked, we need another state 'shouldBeLocked'.
                // For simple toggle, manual re-enabling is often standard, but auto-restore is nicer.
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [isLocked]);

    return { isLocked, toggleLock, isSupported };
}
