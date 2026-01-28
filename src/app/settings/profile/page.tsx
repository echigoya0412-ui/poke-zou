"use client";

import { User, Mail, LogOut, ChevronLeft, Camera, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProfileSettings } from "@/hooks/useProfileSettings";
import { useEffect, useState } from "react";
import { usePremium } from "@/context/PremiumContext";
import PremiumModal from "@/components/premium/PremiumModal";

export default function ProfileSettingsPage() {
    const router = useRouter();
    const { profile, updateNickname, updateAvatar, mounted } = useProfileSettings();
    const { isPremium, downgrade } = usePremium();
    const [name, setName] = useState('');
    const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

    useEffect(() => {
        if (profile?.nickname) {
            setName(profile.nickname);
        }
    }, [profile?.nickname]);

    const handleSave = () => {
        updateNickname(name);
        alert("変更を保存しました");
    };

    const handleLogout = () => {
        // Mock logout logic
        alert("ログアウトしました");
        router.push("/");
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Limit size to 500KB to avoid localStorage issues
        if (file.size > 500 * 1024) {
            alert("画像サイズは500KB以下にしてください");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                updateAvatar(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans dark:bg-gray-900 transition-colors duration-300">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm flex items-center gap-4 dark:bg-gray-800 dark:border-gray-700">
                <Link href="/menu" className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors dark:text-gray-300 dark:hover:bg-gray-700">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">プロフィール設定</h1>
            </header>

            <main className="p-4 space-y-6">
                {/* Profile Header */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
                    <div className="relative mb-4 group">
                        <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 border-4 border-white shadow-md dark:bg-orange-900/30 dark:border-gray-600 overflow-hidden">
                            {profile.avatarUrl ? (
                                <img src={profile.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={48} />
                            )}
                        </div>
                        <label className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md text-gray-600 border border-gray-200 hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 cursor-pointer">
                            <Camera size={16} />
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                        </label>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{name || profile.nickname}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">guest@example.com</p>
                </div>

                {/* Form Fields */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
                    <div className="p-4 border-b border-gray-50 dark:border-gray-700">
                        <label className="block text-xs font-bold text-gray-500 mb-1 dark:text-gray-400">ニックネーム</label>
                        <div className="flex items-center gap-3">
                            <User size={18} className="text-gray-400 dark:text-gray-500" />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full text-sm text-gray-900 outline-none dark:bg-transparent dark:text-gray-200"
                            />
                        </div>
                    </div>
                    <div className="p-4">
                        <label className="block text-xs font-bold text-gray-500 mb-1 dark:text-gray-400">メールアドレス</label>
                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-gray-400 dark:text-gray-500" />
                            <input
                                type="email"
                                defaultValue="guest@example.com"
                                disabled
                                className="w-full text-sm text-gray-500 outline-none bg-transparent cursor-not-allowed dark:text-gray-600"
                            />
                        </div>
                    </div>
                </div>

                {/* Subscription Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
                    <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400">会員ステータス</span>
                        {isPremium ? (
                            <span className="px-2 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1">
                                <Sparkles size={10} fill="currentColor" /> PREMIUM
                            </span>
                        ) : (
                            <span className="px-2 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-full dark:bg-gray-700 dark:text-gray-400">
                                FREE
                            </span>
                        )}
                    </div>

                    <div className="p-4">
                        {isPremium ? (
                            <div className="text-center">
                                <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">プレミアム会員</p>
                                <p className="text-xs text-gray-400 mb-4">次回の更新日: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                                <button
                                    onClick={() => {
                                        if (confirm("本当に解約しますか？ \n(プレミアム機能が即座に利用できなくなります)")) {
                                            downgrade();
                                            alert("解約しました。Freeプランに戻りました。");
                                        }
                                    }}
                                    className="text-xs text-red-500 hover:text-red-600 font-bold"
                                >
                                    解約する
                                </button>
                            </div>
                        ) : (
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
                                    プレミアム会員になると、<span className="font-bold text-orange-500">AI制限解除</span>や<span className="font-bold text-orange-500">特別レシピ</span>など、便利な機能が使い放題になります。
                                </p>
                                <button
                                    onClick={() => setIsPremiumModalOpen(true)}
                                    className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    <Sparkles size={18} />
                                    プレミアムにアップグレード
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />

                {/* Actions */}
                <div className="space-y-3">
                    <button
                        onClick={handleSave}
                        className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-sm hover:bg-orange-600 transition-colors"
                    >
                        変更を保存
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full bg-white text-red-500 font-bold py-3 px-4 rounded-xl shadow-sm border border-gray-100 hover:bg-red-50 transition-colors flex items-center justify-center gap-2 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
                    >
                        <LogOut size={18} />
                        ログアウト
                    </button>
                </div>
            </main>
        </div>
    );
}
