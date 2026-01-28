import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Use the stable alias which usually maps to the current 1.5 Flash
// This model has the highest free tier limits (15 RPM) compared to 2.0/experimental models.
export const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

/**
 * Identifies ingredients from an image file using Gemini Vision.
 * Returns a list of identified ingredients.
 */
export async function identifyIngredients(base64Images: string[]): Promise<{ name: string; quantity: string; category: string }[]> {
    if (!apiKey) {
        console.warn("Gemini API Key is missing");
        // Mock response for development if key is missing
        return [
            { name: "トマト", quantity: "3個", category: "野菜" },
            { name: "卵", quantity: "1パック", category: "乳製品・卵" },
            { name: "牛乳", quantity: "1本", category: "乳製品・卵" }
        ];
    }

    try {
        const prompt = `
    Analyze these images of food ingredients (fridge, pantry, etc.) or receipts.
    Identify all visible ingredients across ALL images.
    Merge duplicates where appropriate (e.g. if 'eggs' appear in two photos, just list 'eggs' once with the total quantity if discernable, or just 'estimates').
    Return a valid JSON array of objects with the following structure:
    [
      { "name": "ingredient name in Japanese", "quantity": "estimated quantity or count", "category": "category in Japanese (e.g., 野菜, 肉, 魚, 調味料, etc.)" }
    ]
    Do not include markdown code blocks (like \`\`\`json). Just the raw JSON.
    `;

        const imageParts = base64Images.map(base64 => {
            // Remove the data URL prefix if present to get just the base64 string
            const base64Data = base64.includes(',') ? base64.split(',')[1] : base64;
            return {
                inlineData: {
                    data: base64Data,
                    mimeType: "image/jpeg",
                },
            };
        });

        const result = await model.generateContent([prompt, ...imageParts]);
        const response = await result.response;
        const text = response.text();

        // Clean up if markdown is included despite instructions
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Error identifying ingredients:", error);
        return [];
    }
}
