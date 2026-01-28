"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { Heart, Clock, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function FavoritesPage() {
    const { favorites, removeFavorite, isLoaded } = useFavorites();

    if (!isLoaded) return <div className="min-h-screen bg-white" />;

    return (
        <div className="min-h-screen bg-white pb-24 font-sans">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm">
                <h1 className="text-lg font-bold text-gray-900">お気に入り ({favorites.length})</h1>
            </header>

            <main className="p-4">
                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                            <Heart size={48} className="text-primary fill-primary/20" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">まだお気に入りがありません</h2>
                        <p className="text-sm text-gray-500 mb-8 max-w-xs mx-auto">
                            気になるレシピを保存して、<br />あなただけのレシピ帳を作りましょう！
                        </p>

                        <Link href="/search" className="bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-orange-200 transition-all">
                            レシピを探す
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {favorites.map((fav) => (
                            <div key={fav.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm flex relative">
                                <div className="w-32 bg-gray-200 relative">
                                    {fav.image ? (
                                        <Image src={fav.image} alt={fav.title} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-4xl">🍳</div>
                                    )}
                                </div>
                                <div className="p-3 flex-1">
                                    <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{fav.title}</h3>
                                    <p className="text-xs text-gray-500 mb-2 line-clamp-2">{fav.description}</p>

                                    <div className="flex items-center gap-2 mt-auto">
                                        <Link href={`/recipes/${fav.id}`} className="text-xs bg-primary text-white px-3 py-1.5 rounded-full font-bold">
                                            レシピを見る
                                        </Link>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFavorite(fav.id)}
                                    className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full text-red-500 shadow-sm"
                                >
                                    <Heart size={16} fill="currentColor" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

