"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Search, ChevronLeft, Loader2, Clock, Flame, ChevronRight, Play, Heart } from "lucide-react";
import Link from "next/link";
import { generateRecipes, type Recipe } from "../recipes/actions";
import { richRecipes } from "@/lib/data/recipes";
import { useFavorites } from "@/hooks/useFavorites";
import { usePremium } from "@/context/PremiumContext";
import PremiumModal from "@/components/premium/PremiumModal";

function SearchPageContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("q") || "";
    const [query, setQuery] = useState(initialQuery);
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState<Recipe[]>([]);
    const [expandedRecipe, setExpandedRecipe] = useState<number | null>(null);
    const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

    const { checkLimit, incrementRecipeCount } = usePremium();

    // Favorites Hook
    const { toggleFavorite, isFavorite } = useFavorites();

    // Auto-search on mount if query exists
    useEffect(() => {
        if (initialQuery) {
            handleSearch(undefined, initialQuery);
        }
    }, [initialQuery]);

    const handleSearch = async (e?: React.FormEvent, overrideQuery?: string) => {
        e?.preventDefault();
        const searchQuery = overrideQuery || query;
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setResults([]);
        setExpandedRecipe(null); // Reset expansion

        // 1. Search Local Rich Recipes
        const localMatches = richRecipes.filter(r =>
            r.title.includes(searchQuery) ||
            r.ingredients.some(i => i.name.includes(searchQuery)) ||
            r.description.includes(searchQuery) ||
            r.keywords?.some(k => k.includes(searchQuery))
        ).map(r => ({
            id: r.id,
            title: r.title,
            time: r.time,
            difficulty: "Medium" as const, // Default for rich recipes
            description: r.description,
            ingredients: r.ingredients.map(i => `${i.name} ${i.amount}`),
            instructions: r.steps.map(s => s.text),
            missingIngredients: [],
            videoThumb: r.videoThumb
        }));

        try {
            // 2. Generate AI Recipes
            let aiRecipes: Recipe[] = [];

            // Check Premium Limit for AI
            if (checkLimit('recipe', 3)) {
                aiRecipes = await generateRecipes([searchQuery], {});
                incrementRecipeCount();
            } else {
                // If limit reached, we simply don't fetch AI recipes.
                // Optionally trigger modal here if local results are also empty?
                // For now, let's just trigger modal to inform user they are missing out
                setIsPremiumModalOpen(true);
            }

            // Combine: Local first, then unique AI recipes
            const uniqueAiRecipes = aiRecipes.filter(ai =>
                !localMatches.some(local =>
                    local.title === ai.title ||
                    local.title.includes(ai.title) ||
                    ai.title.includes(local.title)
                )
            );
            setResults([...localMatches, ...uniqueAiRecipes]);
        } catch (error) {
            console.error(error);
            alert("検索に失敗しました");
            // Still show local results if AI fails
            setResults(localMatches);
        } finally {
            setIsSearching(false);
        }
    };

    const categories = [
        { name: "野菜", icon: "🥬" },
        { name: "お肉", icon: "🥩" },
        { name: "魚介", icon: "🐟" },
        { name: "ご飯・麺", icon: "🍚" },
        { name: "簡単", icon: "⚡" },
        { name: "節約", icon: "💰" },
    ];

    return (
        <div className="min-h-screen bg-white pb-24 font-sans text-left">
            {/* Search Header */}
            <header className="sticky top-0 z-40 bg-white px-4 py-3 shadow-sm flex items-center gap-2">
                <Link href="/" className="text-gray-500 p-1">
                    <ChevronLeft size={24} />
                </Link>
                <form onSubmit={handleSearch} className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                        placeholder="料理名・食材で検索"
                        className="w-full bg-gray-100 text-gray-900 text-sm py-2.5 pl-10 pr-4 rounded-full border-none focus:ring-2 focus:ring-primary/50 outline-none font-medium placeholder:text-gray-400"
                    />
                </form>
            </header>

            <main className="p-4">
                {/* Empty State / Categories */}
                {!isSearching && results.length === 0 && (
                    <div className="animate-fade-in">
                        <h2 className="font-bold text-gray-800 mb-4">カテゴリーから探す</h2>
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {categories.map((cat) => (
                                <button
                                    key={cat.name}
                                    onClick={() => {
                                        setQuery(cat.name);
                                        // Optionally trigger search immediately
                                        // handleSearch(undefined, cat.name); // Uncomment if immediate search desired
                                    }}
                                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-orange-50 hover:border-orange-100 hover:text-primary transition-colors"
                                >
                                    <span className="text-2xl">{cat.icon}</span>
                                    <span className="font-bold text-sm text-gray-700">{cat.name}</span>
                                </button>
                            ))}
                        </div>

                        <h2 className="font-bold text-gray-800 mb-4">人気キーワード</h2>
                        <div className="flex flex-wrap gap-2">
                            {["豚肉", "キャベツ", "卵", "レンジで簡単", "作り置き"].map(tag => (
                                <button
                                    key={tag}
                                    onClick={() => setQuery(tag)}
                                    className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Loading */}
                {isSearching && (
                    <div className="py-20 flex flex-col items-center justify-center text-primary">
                        <Loader2 className="w-10 h-10 animate-spin mb-4" />
                        <p className="font-bold">レシピを検索中...</p>
                    </div>
                )}

                {/* Results */}
                {results.length > 0 && (
                    <div className="space-y-4 animate-fade-in">
                        <p className="text-sm text-gray-500 font-bold">{results.length}件のレシピが見つかりました</p>

                        {results.map((recipe, idx) => {
                            const favId = recipe.id || recipe.title; // Fallback to title if AI generated without ID
                            const isFav = isFavorite(favId);
                            return (
                                <div
                                    key={idx}
                                    onClick={() => setExpandedRecipe(expandedRecipe === idx ? null : idx)}
                                    className={`bg-white border text-left rounded-xl overflow-hidden shadow-sm card-shadow cursor-pointer transition-all duration-300 ${recipe.id ? 'border-orange-200 ring-1 ring-orange-200' : 'border-gray-100'
                                        } ${expandedRecipe === idx ? 'ring-2 ring-primary' : ''}`}
                                >
                                    <div className="flex relative">
                                        {/* Image Logic */}
                                        <div className="w-32 bg-gray-200 flex items-center justify-center flex-shrink-0 relative min-h-[120px]">
                                            {recipe.videoThumb ? (
                                                <Image src={recipe.videoThumb} alt={recipe.title} fill className="object-cover" />
                                            ) : (
                                                <span className="text-4xl">🍳</span>
                                            )}
                                            {/* Badges */}
                                            {recipe.id && (
                                                <div className="absolute top-0 left-0 bg-primary text-white text-[10px] font-bold px-2 py-1">動画あり</div>
                                            )}
                                        </div>

                                        <div className="p-3 flex-1 flex flex-col justify-start pr-12">
                                            <div>
                                                <h3 className="font-bold text-gray-900 leading-tight mb-1 line-clamp-2">{recipe.title}</h3>
                                                <p className="text-xs text-gray-500 line-clamp-2">{recipe.description}</p>
                                            </div>

                                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
                                                <span className="flex items-center gap-1">
                                                    <Clock size={12} /> {recipe.time}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Flame size={12} className={recipe.difficulty === "Easy" ? "text-green-500" : "text-orange-500"} />
                                                    {recipe.difficulty}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleFavorite({
                                                    id: favId,
                                                    title: recipe.title,
                                                    description: recipe.description || "",
                                                    image: recipe.videoThumb
                                                });
                                            }}
                                            className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
                                        >
                                            <Heart
                                                size={20}
                                                className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"}
                                            />
                                        </button>

                                        <div className="flex items-center px-2 text-gray-300">
                                            <ChevronRight className={`transition-transform duration-300 ${expandedRecipe === idx ? 'rotate-90 text-primary' : ''}`} />
                                        </div>
                                    </div>

                                    {/* Expanded Content */}
                                    {expandedRecipe === idx && (
                                        <div className="p-4 border-t border-gray-100 bg-orange-50/30 animate-fade-in cursor-auto" onClick={(e) => e.stopPropagation()}>

                                            {/* Link to Full Page for Rich Recipes */}
                                            {recipe.id && (
                                                <Link href={`/recipes/${recipe.id}`} className="block w-full mb-4">
                                                    <button className="w-full py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-md hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
                                                        <Play size={18} fill="white" />
                                                        作り方動画を見る (手順へ)
                                                    </button>
                                                </Link>
                                            )}

                                            <h4 className="font-bold text-sm text-gray-800 mb-2 mt-1">🥕 材料</h4>
                                            <ul className="list-disc list-inside text-sm text-gray-700 mb-4 bg-white p-3 rounded-lg border border-gray-100">
                                                {recipe.ingredients.map((ing, i) => (
                                                    <li key={i} className="mb-1">{ing}</li>
                                                ))}
                                            </ul>

                                            <h4 className="font-bold text-sm text-gray-800 mb-2">🔥 作り方</h4>
                                            <ol className="list-decimal list-inside text-sm text-gray-700 bg-white p-3 rounded-lg border border-gray-100 space-y-2">
                                                {recipe.instructions.map((step, i) => (
                                                    <li key={i} className="leading-relaxed pl-1"><span className="pl-1">{step}</span></li>
                                                ))}
                                            </ol>

                                            {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
                                                <div className="mt-4 bg-red-50 p-3 rounded-lg border border-red-100">
                                                    <span className="text-xs font-bold text-red-500 block mb-1">足りない材料:</span>
                                                    <div className="flex flex-wrap gap-1">
                                                        {recipe.missingIngredients.map(m => (
                                                            <span key={m} className="text-xs text-red-600 bg-white px-2 py-0.5 rounded border border-red-100">
                                                                {m}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
            <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
            <SearchPageContent />
        </Suspense>
    );
}
