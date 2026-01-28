"use client";

import { Clock, Heart, Share2, Flame, AlertCircle, Zap } from "lucide-react";
import { useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useWakeLock } from "@/hooks/useWakeLock";

import RecipeSlideshow from "@/components/recipe/RecipeSlideshow";
import IngredientList from "@/components/recipe/IngredientList";
import StepByStep from "@/components/recipe/StepByStep";
import ReviewSection from "@/components/recipe/ReviewSection";

// Define the shape of the recipe object based on usage
interface Recipe {
    id: string;
    title: string;
    description: string;
    time: string;
    calories: string;
    cost: string;
    videoThumb: string;
    steps: { text: string; image?: string }[];
    ingredients: { name: string; amount: string }[];
    tips: string;
}

interface RecipeDetailClientProps {
    recipe: Recipe;
}

export default function RecipeDetailClient({ recipe }: RecipeDetailClientProps) {
    const [activeTab, setActiveTab] = useState("作り方");

    // Favorites Logic
    const { isFavorite, toggleFavorite } = useFavorites();
    const isFav = recipe ? isFavorite(recipe.id) : false;

    // Wake Lock (Cook Mode)
    const { isLocked, toggleLock, isSupported } = useWakeLock();

    const handleShare = async () => {
        if (navigator.share && recipe) {
            try {
                await navigator.share({
                    title: recipe.title,
                    text: recipe.description,
                    url: window.location.href,
                });
            } catch (error) {
                console.log('Error sharing:', error);
                // Don't alert on user cancellation, but maybe on real errors?
                // For now keep silent on error to not annoy.
            }
        } else {
            // Fallback for desktop/unsupported
            try {
                await navigator.clipboard.writeText(window.location.href);
                alert("URLをコピーしました！");
            } catch (err) {
                alert("URLのコピーに失敗しました");
            }
        }
    };

    if (!recipe) {
        return <div className="p-8 text-center">Recipe not found</div>;
    }

    // Slides logic for slideshow
    const slides = [recipe.videoThumb, ...recipe.steps.map(s => s.image).filter(Boolean) as string[]];

    return (
        <div className="min-h-screen bg-white pb-24 font-sans">

            {/* Sticky Video Player Header */}
            <RecipeSlideshow
                title={recipe.title}
                videoThumb={recipe.videoThumb}
                slides={slides}
            />

            {/* Title Section */}
            <div className="p-4 border-b border-gray-100">
                <h1 className="text-xl font-bold text-gray-900 leading-snug mb-2">{recipe.title}</h1>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Clock size={14} /> {recipe.time}</span>
                    <span className="flex items-center gap-1"><Flame size={14} className="text-orange-500" /> {recipe.calories}</span>
                    <span className="flex items-center gap-1"><AlertCircle size={14} /> {recipe.cost}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{recipe.description}</p>

                <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                    <button
                        onClick={() => toggleFavorite({
                            id: recipe.id,
                            title: recipe.title,
                            description: recipe.description,
                            image: recipe.videoThumb
                        })}
                        className={`flex-1 min-w-[100px] py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-colors ${isFav ? "bg-red-50 text-red-500" : "bg-orange-50 text-primary"
                            }`}
                    >
                        <Heart size={14} fill={isFav ? "currentColor" : "none"} /> {isFav ? "保存済み" : "保存"}
                    </button>

                    {isSupported && (
                        <button
                            onClick={toggleLock}
                            className={`flex-1 min-w-[120px] py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-colors ${isLocked ? "bg-green-100 text-green-700 border border-green-200" : "bg-gray-50 text-gray-600 border border-transparent"
                                }`}
                        >
                            <Zap size={14} fill={isLocked ? "currentColor" : "none"} />
                            {isLocked ? "クックモードON" : "クックモード"}
                        </button>
                    )}

                    <button
                        onClick={handleShare}
                        className="flex-1 min-w-[100px] bg-gray-50 text-gray-600 py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1 hover:bg-gray-100"
                    >
                        <Share2 size={14} /> シェア
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="sticky top-0 bg-white border-b border-gray-100 flex z-40">
                {["作り方", "材料", "レビュー"].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-gray-400"}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <main className="p-4">
                {/* Method Tab */}
                {activeTab === "作り方" && (
                    <StepByStep
                        steps={recipe.steps}
                        ingredients={recipe.ingredients}
                        tips={recipe.tips}
                        onSwitchTab={setActiveTab}
                    />
                )}

                {/* Ingredients Tab */}
                {activeTab === "材料" && (
                    <IngredientList
                        ingredients={recipe.ingredients}
                        recipeId={recipe.id}
                    />
                )}

                {/* Reviews Tab */}
                {activeTab === "レビュー" && (
                    <ReviewSection />
                )}
            </main>

        </div>
    );
}
