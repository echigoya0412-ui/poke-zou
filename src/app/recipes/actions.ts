"use server";

import { model } from "@/lib/gemini";

export interface Recipe {
    id?: string; // Optional ID for rich recipes
    title: string;
    time: string;
    difficulty: "Easy" | "Medium" | "Hard";
    description: string;
    ingredients: string[];
    instructions: string[];
    missingIngredients: string[];
    videoThumb?: string; // Optional video/image
}

export interface SearchFilters {
    level?: string;
    time?: string;
    tools?: string[];
}

export async function generateRecipes(ingredients: string[], filters: SearchFilters): Promise<Recipe[]> {
    if (ingredients.length === 0) return [];

    const prompt = `
  I have the following ingredients in my fridge: ${ingredients.join(", ")}.
  Suggest 3 recipes I can make. 
  
  Constraints:
  ${filters.level ? `- Difficulty: ${filters.level}` : ""}
  ${filters.time ? `- Cooking Time: ${filters.time}` : ""}
  ${filters.tools && filters.tools.length > 0 ? `- Preferred Tools: ${filters.tools.join(", ")}` : ""}
  
  Prioritize recipes that use the available ingredients.
  Return a JSON array of objects with this EXACT structure (no markdown):
  [
    {
      "title": "Recipe Name",
      "time": "Cooking time (e.g. 15 min)",
      "difficulty": "Easy" or "Medium" or "Hard",
      "description": "Brief description",
      "ingredients": ["List", "of", "all", "ingredients", "needed"],
      "instructions": ["Step 1", "Step 2", "Step 3"],
      "missingIngredients": ["List", "of", "missing", "items", "if", "any"]
    }
  ]
  match the user's language (Japanese).
  
  IMPORTANT: Title (title) MUST be in Japanese ONLY. Do NOT include English translations or parentheses like "Recipe Name (English Name)". Just "Recipe Name".
  `;

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
        // Mock response
        return [
            {
                title: "Mock: Vegetable Curry",
                time: "30 min",
                difficulty: "Easy",
                description: "A simple curry using your available vegetables.",
                ingredients: ["Potatoes", "Carrots", "Onions", "Curry Roux"],
                instructions: ["Cut vegetables.", "Stir fry in a pot.", "Add water and simmer.", "Add curry roux."],
                missingIngredients: ["Curry Roux"]
            },
            {
                title: "Mock: Stir Fry",
                time: "15 min",
                difficulty: "Medium",
                description: "Quick stir fry with soy sauce flavor.",
                ingredients: ["Cabbage", "Pork", "Soy Sauce"],
                instructions: ["Cut meat and vegetables.", "Fry meat until cooked.", "Add vegetables and fry.", "Season with soy sauce."],
                missingIngredients: []
            },
            {
                title: "Mock: Salad",
                time: "10 min",
                difficulty: "Easy",
                description: "Fresh salad side dish.",
                ingredients: ["Lettuce", "Tomato", "Cucumber", "Dressing"],
                instructions: ["Wash vegetables.", "Cut into bite sizes.", "Pour dressing over."],
                missingIngredients: ["Dressing"]
            }
        ];
    }

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Recipe generation failed:", error);
        return [];
    }
}
