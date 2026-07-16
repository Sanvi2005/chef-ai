import { generateRecipeFromAI } from '../services/geminiService.js';
import { validateRecipe } from '../utils/validateRecipe.js';
import { getLocalFallbackRecipe } from '../utils/fallbackRecipes.js';

/**
 * Handles recipe generation requests.
 * Runs AI request with a 30-second timeout.
 * If any part of the AI flow fails (timeout, network, malformed JSON, schema mismatch),
 * it recovers by generating a valid fallback recipe from local culinary templates.
 */
export const generateRecipe = async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || typeof ingredients !== 'string' || !ingredients.trim()) {
    return res.status(400).json({
      success: false,
      error: 'invalid_input',
      message: 'Please provide a valid ingredients list.',
    });
  }

  // Set up a 30-second timeout race
  const timeoutMs = 30000;
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error('TIMEOUT'));
    }, timeoutMs);
  });

  try {
    const aiPromise = generateRecipeFromAI(ingredients);

    // Race Gemini request against 30s timeout
    const rawResponse = await Promise.race([aiPromise, timeoutPromise]);
    clearTimeout(timeoutId);

    // Try parsing JSON
    let parsedData;
    try {
      parsedData = JSON.parse(rawResponse);
    } catch (parseError) {
      console.error('Failed to parse Gemini response as JSON. Raw output:', rawResponse);
      console.log('Triggering local fallback generator...');
      const fallbackRecipe = getLocalFallbackRecipe(ingredients);
      return res.json({
        success: true,
        isInsufficient: false,
        recipe: fallbackRecipe,
        isFallback: true,
      });
    }

    // Validate Schema
    const validationResult = validateRecipe(parsedData);
    if (!validationResult.isValid) {
      console.error('Validation failed:', validationResult.error, 'Data:', parsedData);
      console.log('Triggering local fallback generator...');
      const fallbackRecipe = getLocalFallbackRecipe(ingredients);
      return res.json({
        success: true,
        isInsufficient: false,
        recipe: fallbackRecipe,
        isFallback: true,
      });
    }

    // Return successfully structured response
    if (validationResult.isInsufficient) {
      return res.json({
        success: true,
        isInsufficient: true,
        missingIngredients: parsedData.missingIngredients,
        message: parsedData.message,
      });
    }

    return res.json({
      success: true,
      isInsufficient: false,
      recipe: parsedData,
    });

  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Recipe controller error (AI failure):', error.message || error);
    console.log('Triggering local fallback generator...');

    try {
      const fallbackRecipe = getLocalFallbackRecipe(ingredients);
      return res.json({
        success: true,
        isInsufficient: false,
        recipe: fallbackRecipe,
        isFallback: true,
      });
    } catch (fallbackError) {
      console.error('Local fallback system failed:', fallbackError);
      return res.status(500).json({
        success: false,
        error: 'server_error',
        message: 'Both the AI service and local fallback systems are currently unavailable. Please try again.',
      });
    }
  }
};
