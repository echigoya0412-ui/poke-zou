"use client";

import { useState, useEffect } from "react";
import { ChefHat, Loader2, Clock, Gauge, ArrowRight, Search } from "lucide-react";
import { generateRecipes, type Recipe } from "./actions";
import { subscribeToInventory, type Ingredient } from "@/lib/firestore-actions";
import { usePremium } from "@/context/PremiumContext";
import PremiumModal from "@/components/premium/PremiumModal";
import { useAuth } from "@/hooks/useAuth";

export default function RecipesPage() {
    const { user } = useAuth();
    const { checkLimit, incrementRecipeCount } = usePremium();
    const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

    const [items, setItems] = useState<Ingredient[]>([]);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasGenerated, setHasGenerated] = useState(false);

    // Filters
    const [difficulty, setDifficulty] = useState<string>("Medium");
    const [time, setTime] = useState<string | undefined>(undefined);
    const [selectedTools, setSelectedTools] = useState<string[]>([]);

    // Expanded State
    const [expandedRecipe, setExpandedRecipe] = useState<number | null>(null);

    useEffect(() => {
        if (!user) return;
        const unsubscribe = subscribeToInventory(user.uid, setItems);
        return () => unsubscribe();
    }, [user]);

    const handleGenerate = async () => {
        // Premium Check
        if (!checkLimit('recipe', 3)) {
            setIsPremiumModalOpen(true);
            return;
        }

        setIsLoading(true);
        setHasGenerated(true);
        try {
            const ingredientNames = items.map(i => i.name);
            // Mock if empty for demo, otherwise use real
            const input = ingredientNames.length > 0 ? ingredientNames : ["Potato", "Onion", "Carrot"];

            const results = await generateRecipes(input, {
                level: difficulty,
                time: time,
                tools: selectedTools
            });
            setRecipes(results);
            setExpandedRecipe(null);
            incrementRecipeCount();
        } catch (e) {
            console.error(e);
            alert("Failed to generate recipes");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-6 pb-32 bg-gray-50 dark:bg-zinc-950">
            <header className="mb-6 pt-4">
                <h1 className="text-3xl font-extrabold tracking-tight">
                    AI <span className="text-primary">Chef</span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Build recipes from your {items.length} ingredients
                </p>
            </header>

            {/* Controls */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800 mb-8 space-y-6">
                <h2 className="text-lg font-bold">検索設定</h2>

                {/* Time */}
                <div>
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">調理時間</label>
                    <div className="grid grid-cols-4 gap-2">
                        {[
                            { label: "指定なし", val: undefined },
                            { label: "5分", val: "Under 5 min" },
                            { label: "15分", val: "Under 15 min" },
                            { label: "30分", val: "Under 30 min" },
                        ].map(t => (
                            <button
                                key={t.label}
                                onClick={() => setTime(t.val === time ? undefined : t.val)}
                                className={`py-2 rounded border text-sm font-medium transition-all ${time === t.val
                                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                                    : "bg-white text-gray-700 border-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:border-zinc-700"
                                    }`}
                            >
                                {t.label}
                            </button>
                        ))}
                        <button
                            onClick={() => setTime(time === "Under 60 min" ? undefined : "Under 60 min")}
                            className={`py-2 rounded border text-sm font-medium transition-all ${time === "Under 60 min"
                                ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                                : "bg-white text-gray-700 border-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:border-zinc-700"
                                }`}
                        >
                            60分
                        </button>
                    </div>
                </div>

                {/* Tools */}
                <div>
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">調理器具</label>
                    <div className="grid grid-cols-4 gap-2">
                        <button
                            onClick={() => setSelectedTools([])}
                            className={`py-2 rounded border text-sm font-medium transition-all ${selectedTools.length === 0
                                ? "bg-transparent border-gray-200 text-gray-700 dark:text-gray-400"
                                : "bg-transparent border-gray-200 text-gray-700 dark:text-gray-400"
                                }`}
                        >
                            指定なし
                        </button>
                        {["レンジ", "フライパン", "鍋", "炊飯器"].map(toolLabel => {
                            const toolValMap: Record<string, string> = { "レンジ": "Microwave", "フライパン": "Frying Pan", "鍋": "Pot", "炊飯器": "Rice Cooker" };
                            const toolVal = toolValMap[toolLabel];
                            const isSelected = selectedTools.includes(toolVal);
                            return (
                                <button
                                    key={toolLabel}
                                    onClick={() => {
                                        setSelectedTools(prev =>
                                            isSelected ? prev.filter(p => p !== toolVal) : [...prev, toolVal]
                                        );
                                    }}
                                    className={`py-2 rounded border text-sm font-medium transition-all ${isSelected
                                        ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                                        : "bg-white text-gray-700 border-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:border-zinc-700"
                                        }`}
                                >
                                    {toolLabel}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Difficulty */}
                <div>
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">料理レベル</label>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { label: "初心者", val: "Easy" },
                            { label: "中級", val: "Medium" },
                            { label: "上級", val: "Hard" }
                        ].map(level => (
                            <button
                                key={level.label}
                                onClick={() => setDifficulty(level.val)}
                                className={`py-2 rounded border text-sm font-medium transition-all ${difficulty === level.val
                                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                                    : "bg-white text-gray-700 border-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:border-zinc-700"
                                    }`}
                            >
                                {level.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="w-full py-4 bg-black text-white rounded-lg font-bold text-md shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 dark:bg-white dark:text-black"
                >
                    {isLoading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
                    <span>{isLoading ? "検索中..." : "レシピを検索"}</span>
                </button>
            </div>

            {/* Results */}
            {hasGenerated && recipes.length === 0 && !isLoading && (
                <div className="text-center py-10 opacity-50">
                    該当するレシピがありません<br />条件を変えてみてください
                </div>
            )}

            <div className="space-y-4">
                {recipes.map((recipe, idx) => (
                    <div key={idx} className="bg-white dark:bg-zinc-900 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-zinc-800 animate-in slide-in-from-bottom-5 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold line-clamp-2">{recipe.title}</h3>
                            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${recipe.difficulty === "Easy" ? "bg-green-100 text-green-600" :
                                recipe.difficulty === "Medium" ? "bg-yellow-100 text-yellow-600" :
                                    "bg-red-100 text-red-600"
                                }`}>
                                {recipe.difficulty}
                            </span>
                        </div>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-3">
                            {recipe.description}
                        </p>

                        <div className="flex items-center gap-4 text-xs font-medium text-gray-400 mb-4">
                            <div className="flex items-center gap-1">
                                <Clock size={14} />
                                {recipe.time}
                            </div>
                        </div>

                        {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
                            <div className="mb-4 bg-red-50 dark:bg-red-900/20 p-3 rounded-xl">
                                <span className="text-xs font-bold text-red-500 block mb-1">Missing:</span>
                                <div className="flex flex-wrap gap-1">
                                    {recipe.missingIngredients.map(m => (
                                        <span key={m} className="text-xs text-red-600 bg-red-100 dark:bg-red-900/40 px-2 py-0.5 rounded-md">
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            onClick={() => setExpandedRecipe(expandedRecipe === idx ? null : idx)}
                            className="w-full py-3 bg-gray-50 dark:bg-zinc-800 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group"
                        >
                            {expandedRecipe === idx ? "Hide Instructions" : "View Instructions"}
                            <ArrowRight size={16} className={`group-hover:translate-x-1 transition-transform ${expandedRecipe === idx ? "rotate-90" : ""}`} />
                        </button>

                        {/* Expanded Instructions */}
                        {expandedRecipe === idx && (
                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800 animate-in slide-in-from-top-2">
                                <h4 className="font-bold mb-2 text-sm">Ingredients Needed:</h4>
                                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mb-4 px-2">
                                    {recipe.ingredients && recipe.ingredients.map((ing, i) => (
                                        <li key={i}>{ing}</li>
                                    ))}
                                </ul>

                                <h4 className="font-bold mb-2 text-sm">Instructions:</h4>
                                <ol className="list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 px-2">
                                    {recipe.instructions && recipe.instructions.map((step, i) => (
                                        <li key={i}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
        </div>
    );
}
