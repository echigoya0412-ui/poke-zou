"use client";

import { Users } from "lucide-react";
import Image from "next/image";

interface Step {
    text: string;
    image?: string;
}

interface Ingredient {
    name: string;
    amount: string;
}

interface StepByStepProps {
    steps: Step[];
    ingredients: Ingredient[];
    tips: string;
    onSwitchTab: (tab: string) => void;
}

export default function StepByStep({ steps, ingredients, tips, onSwitchTab }: StepByStepProps) {
    return (
        <div className="space-y-8 animate-fade-in">

            {/* Ingredients Summary in Method */}
            <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <Users size={16} /> 材料 (2人分)
                    </h3>
                    <button onClick={() => onSwitchTab("材料")} className="text-xs text-primary font-bold bg-white px-2 py-1 rounded shadow-sm">
                        チェックリストを使う
                    </button>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    {ingredients.map((ing, i) => (
                        <li key={i} className="flex justify-between border-b border-orange-100/50 pb-1">
                            <span className="text-gray-700">{ing.name}</span>
                            <span className="font-bold text-gray-900">{ing.amount}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Step by Step */}
            <div className="space-y-6">
                {steps.map((step, idx) => (
                    <div key={idx} className="relative pl-6 border-l-2 border-gray-100 pb-6 last:pb-0 last:border-0">
                        <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                            {idx + 1}
                        </span>

                        <p className="text-sm text-gray-800 leading-relaxed font-medium mb-3">
                            {step.text}
                        </p>

                        {step.image && (
                            <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-sm card-shadow">
                                <Image src={step.image} alt={`Step ${idx + 1}`} fill className="object-cover" />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Tips */}
            <div className="bg-gray-50 p-4 rounded-xl mt-6">
                <h4 className="font-bold text-sm text-gray-800 mb-2">💡 美味しく作るコツ</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{tips}</p>
            </div>
        </div>
    );
}
