"use client";

import { ChevronLeft, Bell, AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationsPage() {
    const { notifications, isLoading } = useNotifications();

    return (
        <div className="min-h-screen bg-white pb-24 font-sans text-gray-900">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white px-4 py-3 shadow-sm flex items-center gap-2">
                <Link href="/" className="text-gray-500 p-1">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="font-bold text-lg flex-1 text-center pr-8">お知らせ</h1>
            </header>

            <main className="p-4 space-y-4">
                {isLoading ? (
                    <div className="text-center py-10 text-gray-400">
                        読み込み中...
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <Bell size={48} className="mx-auto mb-4 opacity-20" />
                        <p>現在お知らせはありません</p>
                    </div>
                ) : (
                    notifications.map((notif) => (
                        <div
                            key={notif.id}
                            className={`p-4 rounded-2xl border flex gap-4 transition-all ${notif.read ? "bg-white border-gray-100" : "bg-orange-50/50 border-orange-100"
                                }`}
                        >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.type === "warning" ? "bg-red-100 text-red-500" :
                                notif.type === "success" ? "bg-green-100 text-green-500" :
                                    "bg-blue-100 text-blue-500"
                                }`}>
                                {notif.type === "warning" ? <AlertTriangle size={20} /> :
                                    notif.type === "success" ? <CheckCircle2 size={20} /> :
                                        <Info size={20} />}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className={`font-bold text-sm ${notif.read ? "text-gray-700" : "text-gray-900"}`}>
                                        {notif.title}
                                    </h3>
                                    <span className="text-[10px] text-gray-400 whitespace-nowrap ml-2">
                                        {notif.date}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    {notif.message}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}
