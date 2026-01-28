"use client";

import { Settings, ChevronLeft, Trash2, Smartphone, Moon, Wifi } from "lucide-react";
import Link from "next/link";
import { useAppSettings } from "@/hooks/useAppSettings";

export default function AppSettingsPage() {
    const { settings, updateSetting, clearCache, mounted } = useAppSettings();

    if (!mounted) return null; // Avoid hydration mismatch

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans dark:bg-gray-900 transition-colors duration-300">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm flex items-center gap-4 dark:bg-gray-800 dark:border-gray-700">
                <Link href="/menu" className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors dark:text-gray-300 dark:hover:bg-gray-700">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">アプリ設定</h1>
            </header>

            <main className="p-4 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:divide-gray-700 transition-colors duration-300">

                    {/* Data Usage */}
                    <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Wifi size={20} className="text-gray-500 dark:text-gray-400" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">低データモード（画像圧縮）</span>
                        </div>
                        <button
                            onClick={() => updateSetting('lowDataMode', !settings.lowDataMode)}
                            className={`w-12 h-6 rounded-full relative transition-colors ${settings.lowDataMode ? 'bg-orange-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${settings.lowDataMode ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* Theme */}
                    <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Moon size={20} className="text-gray-500 dark:text-gray-400" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">ダークモード</span>
                        </div>
                        <button
                            onClick={() => updateSetting('darkMode', !settings.darkMode)}
                            className={`w-12 h-6 rounded-full relative transition-colors ${settings.darkMode ? 'bg-orange-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${settings.darkMode ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* Cache */}
                    <button
                        onClick={clearCache}
                        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left dark:hover:bg-gray-700"
                    >
                        <div className="flex items-center gap-3">
                            <Trash2 size={20} className="text-red-500" />
                            <span className="text-sm font-medium text-red-500">キャッシュの削除</span>
                        </div>
                        <span className="text-xs text-gray-400">23 MB</span>
                    </button>
                </div>

                {/* Version Info */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-4 flex items-center justify-between dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
                    <div className="flex items-center gap-3">
                        <Smartphone size={20} className="text-gray-500 dark:text-gray-400" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">バージョン情報</span>
                    </div>
                    <span className="text-sm text-gray-400">1.0.0</span>
                </div>
            </main>
        </div>
    );
}
