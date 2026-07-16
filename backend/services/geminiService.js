import axios from "axios";
import dotenv from "dotenv";
import { getRecipeGenerationPrompt } from "../prompts/recipePrompt.js";

dotenv.config();

export const generateRecipeFromAI = async (ingredientsList) => {
  const prompt = getRecipeGenerationPrompt(ingredientsList);

  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "google/gemini-3.5-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
      max_tokens: 2000,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const rawContent = response.data.choices[0].message.content;
  
  // Clean up potential markdown code fences returned by OpenRouter
  return rawContent.replace(/^\s*```json?/i, "").replace(/```\s*$/, "").trim();
};