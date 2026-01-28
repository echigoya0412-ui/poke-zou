"use client";

import Link from "next/link";
import { type Ingredient } from "@/lib/firestore-actions";
import { cn } from "@/lib/utils";

interface IngredientsShelfProps {
    items: Ingredient[];
}

export default function IngredientsShelf({ items }: IngredientsShelfProps) {
    // Group items by name logic (moved from page.tsx)
    const groupedItems = items.reduce((acc, item) => {
        if (!acc[item.name]) {
            acc[item.name] = { ...item, count: 0, ids: [] };
        }
        acc[item.name].count += 1;
        acc[item.name].ids.push(item.id || "");
        return acc;
    }, {} as Record<string, Ingredient & { count: number; ids: string[] }>);

    const displayItems = Object.values(groupedItems);

    return (
        <div className="py-6 pt-2">
            <div className="flex justify-between items-end px-4 mb-3">
                <div>
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                        冷蔵庫の食材から探す
                        <span className="text-[10px] font-normal text-gray-400 bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                            {items.length}個
                        </span>
                    </h3>
                </div>
                <Link
                    href="/scan"
                    className="text-xs bg-black dark:bg-zinc-700 text-white dark:text-gray-100 px-3 py-1.5 rounded-full font-bold shadow-sm hover:opacity-80 transition-opacity"
                >
                    + 食材を追加
                </Link>
            </div>

            {/* Fridge Container */}
            <div className="relative mx-4 mt-2 mb-4 p-5 rounded-3xl bg-gradient-to-br from-gray-900 to-black shadow-2xl overflow-hidden border border-gray-800 ring-1 ring-white/10 dark:ring-white/5">

                {/* Ambient Light/Reflection Effect */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                {displayItems.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-sm text-gray-400 mb-3 font-medium">冷蔵庫は空っぽです</p>
                        <Link
                            href="/scan"
                            className="inline-block text-xs bg-white/10 hover:bg-white/20 text-white border border-white/10 px-4 py-2 rounded-full transition-colors backdrop-blur-md"
                        >
                            スキャンして追加する
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-4 gap-3 relative z-10">
                        {displayItems.slice(0, 8).map((item) => (
                            <Link
                                href={`/search?q=${encodeURIComponent(item.name)}`}
                                key={item.name}
                                className="group flex flex-col items-center gap-1.5"
                            >
                                {/* Item Container - Refined Glassmorphism */}
                                <div className="relative w-full aspect-square bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-[0_8px_16px_rgba(0,0,0,0.3)] group-hover:scale-105 group-active:scale-95 transition-all duration-300 ring-1 ring-white/10 group-hover:ring-white/30 group-hover:shadow-[0_8px_24px_rgba(255,255,255,0.1)]">
                                    <span className="text-3xl filter drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] transform group-hover:rotate-12 transition-transform duration-300">
                                        {/* Expanded Icon Logic */}
                                        {item.name.includes("トマト") ? "🍅" :
                                            item.name.includes("卵") || item.name.includes("玉子") ? "🥚" :
                                                item.name.includes("肉") && !item.name.includes("牛肉") && !item.name.includes("豚") && !item.name.includes("鶏") ? "🥩" :
                                                    item.name.includes("牛肉") || item.name.includes("牛") ? "🥩" :
                                                        item.name.includes("豚") ? "🥓" :
                                                            item.name.includes("鶏") || item.name.includes("チキン") ? "🍗" :
                                                                item.name.includes("魚") || item.name.includes("サケ") || item.name.includes("鮭") ? "🐟" :
                                                                    item.name.includes("海老") || item.name.includes("エビ") ? "🦐" :
                                                                        item.name.includes("にんじん") || item.name.includes("人参") ? "🥕" :
                                                                            item.name.includes("じゃがいも") || item.name.includes("ジャガイモ") || item.name.includes("ポテト") ? "🥔" :
                                                                                item.name.includes("玉ねぎ") || item.name.includes("タマネギ") ? "🧅" :
                                                                                    item.name.includes("キャベツ") ? "🥬" :
                                                                                        item.name.includes("レタス") ? "🥬" :
                                                                                            item.name.includes("ブロッコリー") ? "🥦" :
                                                                                                item.name.includes("きゅうり") ? "🥒" :
                                                                                                    item.name.includes("ピーマン") || item.name.includes("パプリカ") ? "🫑" :
                                                                                                        item.name.includes("なす") || item.name.includes("ナス") ? "🍆" :
                                                                                                            item.name.includes("とうもろこし") || item.name.includes("コーン") ? "🌽" :
                                                                                                                item.name.includes("きのこ") || item.name.includes("マッシュルーム") || item.name.includes("しいたけ") ? "🍄" :
                                                                                                                    item.name.includes("牛乳") || item.name.includes("ミルク") ? "🥛" :
                                                                                                                        item.name.includes("チーズ") ? "🧀" :
                                                                                                                            item.name.includes("パン") ? "🍞" :
                                                                                                                                item.name.includes("ご飯") || item.name.includes("米") ? "🍚" :
                                                                                                                                    item.name.includes("麺") ? "🍜" :
                                                                                                                                        item.name.includes("豆腐") ? "🧊" : // Tofu substitute
                                                                                                                                            item.name.includes("納豆") ? "🥢" :
                                                                                                                                                item.name.includes("調味料") ? "🧂" :
                                                                                                                                                    item.name.includes("油") ? "🫗" :
                                                                                                                                                        item.name.includes("酒") ? "🍶" :
                                                                                                                                                            item.name.includes("フルーツ") || item.name.includes("果物") ? "🍎" :
                                                                                                                                                                item.name.includes("りんご") ? "🍎" :
                                                                                                                                                                    item.name.includes("バナナ") ? "🍌" :
                                                                                                                                                                        "🥘"}
                                    </span>

                                    {/* Badge - Refined */}
                                    {item.count > 1 && (
                                        <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-br from-orange-400 to-orange-600 text-white text-[10px] min-w-[18px] h-[18px] flex items-center justify-center rounded-full font-bold border-2 border-gray-900 shadow-md transform group-hover:scale-110 transition-transform z-10">
                                            {item.count}
                                        </span>
                                    )}
                                </div>

                                {/* Label - Brighter and clearer */}
                                <p className="text-[10px] font-medium text-gray-400 text-center line-clamp-1 w-full px-1 group-hover:text-white transition-colors tracking-wide">
                                    {item.name}
                                </p>
                            </Link>
                        ))}
                        {/* Add Button Placeholder if space allows or as last item logic could be added here */}
                    </div>
                )}
            </div>

            {/* Link to see all if many items */}
            {displayItems.length > 8 && (
                <div className="text-center">
                    <Link href="/fridge" className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline underline-offset-2">
                        すべての食材を見る
                    </Link>
                </div>
            )}
        </div>
    );
}
