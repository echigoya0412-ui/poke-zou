import { useState, useEffect } from "react";
import { subscribeToInventory, type Ingredient } from "@/lib/firestore-actions";
import { Timestamp } from "firebase/firestore";
import { useAuth } from "@/hooks/useAuth";

export interface Notification {
    id: string;
    type: "warning" | "info" | "success";
    title: string;
    message: string;
    date: string;
    read: boolean;
}

export function useNotifications() {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const unsubscribe = subscribeToInventory(user.uid, (items) => {
            const newNotifications: Notification[] = [];
            const now = new Date();

            // 1. System Welcome Message
            newNotifications.push({
                id: "welcome",
                type: "success",
                title: "ポケ蔵へようこそ！",
                message: "冷蔵庫の食材管理とレシピ検索を始めましょう。",
                date: "2024/01/01",
                read: true
            });

            // 2. Generate Alerts from Inventory
            items.forEach(item => {
                if (!item.addedAt) return;

                const addedDate = item.addedAt instanceof Timestamp ? item.addedAt.toDate() : new Date(item.addedAt);
                const diffTime = Math.abs(now.getTime() - addedDate.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays > 7) {
                    newNotifications.push({
                        id: `expire-${item.id}`,
                        type: "warning",
                        title: `長期保管中: ${item.name}`,
                        message: `${diffDays}日前に登録されました。まだ新鮮ですか？消費をおすすめします。`,
                        date: "今日",
                        read: false
                    });
                } else if (diffDays > 3) {
                    newNotifications.push({
                        id: `soon-${item.id}`,
                        type: "info",
                        title: `そろそろ使い切り: ${item.name}`,
                        message: `登録から${diffDays}日が経過しました。`,
                        date: "今日",
                        read: false
                    });
                }
            });

            // Sort: Unread first
            newNotifications.sort((a, b) => {
                if (a.read === b.read) return 0;
                return a.read ? 1 : -1;
            });

            setNotifications(newNotifications);
            setUnreadCount(newNotifications.filter(n => !n.read).length);
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    return { notifications, unreadCount, isLoading };
}
