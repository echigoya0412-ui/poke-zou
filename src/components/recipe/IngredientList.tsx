"use client";

import { Check } from "lucide-react";
import { useState, useEffect } from "react";

interface Ingredient {
    name: string;
    amount: string;
}

interface IngredientListProps {
    ingredients: Ingredient[];
    recipeId: string;
}

export default function IngredientList({ ingredients, recipeId }: IngredientListProps) {
    const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(`checkedValues-${recipeId}`);
        if (saved) {
            try {
                setCheckedIngredients(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse saved ingredients", e);
            }
        }
    }, [recipeId]);

    const handleCheck = (index: number) => {
        const newState = { ...checkedIngredients, [index]: !checkedIngredients[index] };
        setCheckedIngredients(newState);
        localStorage.setItem(`checkedValues-${recipeId}`, JSON.stringify(newState));
    };

    return (
        <div className="animate-fade-in">
            <div className="mb-4 text-xs text-gray-500 text-center">
                必要な材料をチェックして買い物リスト代わりに使いましょう
            </div>
            <ul className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                {ingredients.map((ing, i) => (
                    <li
                        key={i}
                        className="flex justify-between items-center p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => handleCheck(i)}
                    >
                        <span className={`font-medium transition-colors ${checkedIngredients[i] ? "text-gray-300 line-through" : "text-gray-700"}`}>
                            {ing.name}
                        </span>
                        <div className="flex items-center gap-4">
                            <span className={`font-bold transition-colors ${checkedIngredients[i] ? "text-gray-300" : "text-gray-900"}`}>
                                {ing.amount}
                            </span>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${checkedIngredients[i] ? "bg-primary border-primary" : "border-gray-300"}`}>
                                {checkedIngredients[i] && <Check size={12} className="text-white" />}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
