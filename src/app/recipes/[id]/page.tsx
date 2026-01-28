import { richRecipes } from "@/lib/data/recipes";
import RecipeDetailClient from "@/components/recipe/RecipeDetailClient";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const recipe = richRecipes.find(r => r.id === id);

    if (!recipe) {
        return {
            title: "レシピが見つかりません - ポケ蔵",
        };
    }

    return {
        title: `${recipe.title}のレシピ・作り方 - ポケ蔵`,
        description: recipe.description,
        openGraph: {
            title: `${recipe.title}のレシピ・作り方`,
            description: recipe.description,
            images: [recipe.videoThumb],
        },
    };
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const recipe = richRecipes.find(r => r.id === id);

    if (!recipe) {
        return <div className="p-8 text-center">Recipe not found</div>;
    }

    return <RecipeDetailClient recipe={recipe} />;
}
