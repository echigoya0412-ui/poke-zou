"use client";

import { User, Settings, HelpCircle, FileText, LogOut, ChevronRight, Bell } from "lucide-react";
import Link from "next/link";
import PremiumBanner from "@/components/premium/PremiumBanner";

export default function MenuPage() {
    const menuItems = [
        { icon: User, label: "プロフィール設定", href: "/settings/profile" },
        { icon: Bell, label: "通知設定", href: "/settings/notifications" },
        { icon: Settings, label: "アプリ設定", href: "/settings/app" },
        { icon: HelpCircle, label: "ヘルプ・お問い合わせ", href: "/settings/help" },
        { icon: FileText, label: "利用規約・プライバシーポリシー", href: "/settings/legal" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm">
                <h1 className="text-lg font-bold text-gray-900">メニュー</h1>
            </header>

            <main className="p-4 space-y-6">
                {/* Premium Banner */}
                <PremiumBanner />

                {/* Menu List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {menuItems.map((item, index) => {
                        const Icon = item.icon;
                        const isImplemented = item.href;

                        if (isImplemented) {
                            return (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-none"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon size={20} className="text-gray-400" />
                                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-300" />
                                </Link>
                            );
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => alert(`${item.label}機能は現在開発中です。\n今後のアップデートをお待ちください！`)}
                                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-none"
                            >
                                <div className="flex items-center gap-3">
                                    <Icon size={20} className="text-gray-400" />
                                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                </div>
                                <ChevronRight size={16} className="text-gray-300" />
                            </button>
                        )
                    })}
                </div>

                <div className="text-center text-xs text-gray-400 mt-8">
                    バージョン 1.0.0
                </div>
            </main>
        </div>
    );
}
