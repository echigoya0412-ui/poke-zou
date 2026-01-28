"use client";

import { Bell, ChevronLeft, Mail, Star, Info } from "lucide-react";
import Link from "next/link";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";

export default function NotificationSettingsPage() {
    const { settings, updateSetting, mounted } = useNotificationSettings();

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans dark:bg-gray-900 transition-colors duration-300">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm flex items-center gap-4 dark:bg-gray-800 dark:border-gray-700">
                <Link href="/menu" className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors dark:text-gray-300 dark:hover:bg-gray-700">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">通知設定</h1>
            </header>

            <main className="p-4 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
                    {/* New Recipes */}
                    <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 rounded-lg text-orange-500 dark:bg-orange-900/30">
                                <Bell size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-200">新着レシピ通知</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">新しいレシピが追加された時にお知らせ</p>
                            </div>
                        </div>
                        <button
                            onClick={() => updateSetting('newRecipes')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.newRecipes ? 'bg-orange-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${settings.newRecipes ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* Recommendations */}
                    <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-yellow-100 rounded-lg text-yellow-500 dark:bg-yellow-900/30">
                                <Star size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-200">おすすめ提案</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">あなたに合った献立を週1回お届け</p>
                            </div>
                        </div>
                        <button
                            onClick={() => updateSetting('recommendations')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.recommendations ? 'bg-orange-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${settings.recommendations ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* App Updates */}
                    <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-500 dark:bg-blue-900/30">
                                <Info size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-200">アップデート情報</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">アプリの更新やメンテナンス情報</p>
                            </div>
                        </div>
                        <button
                            onClick={() => updateSetting('updates')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.updates ? 'bg-orange-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${settings.updates ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>
                </div>

                <p className="text-xs text-gray-400 px-2 dark:text-gray-500">
                    ※ 端末の設定で通知が許可されている必要があります。
                </p>
            </main>
        </div>
    );
}
