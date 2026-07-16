import { generateRecipeFromAI } from '../services/geminiService.js';
import { validateRecipe } from '../utils/validateRecipe.js';

/**
 * Handles recipe generation requests.
 * Runs AI request with a 30-second timeout, parses JSON, and validates the output.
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
      return res.status(502).json({
        success: false,
        error: 'malformed_json',
        message: "We couldn't understand the AI response.",
      });
    }

    // Validate Schema
    const validationResult = validateRecipe(parsedData);
    if (!validationResult.isValid) {
      console.error('Validation failed:', validationResult.error, 'Data:', parsedData);
      return res.status(502).json({
        success: false,
        error: 'validation_failed',
        message: 'The AI response did not meet the required schema.',
        details: validationResult.error,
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

    if (error.message === 'TIMEOUT') {
      return res.status(504).json({
        success: false,
        error: 'timeout',
        message: 'The request timed out. Please try again.',
      });
    }

    console.error('Recipe controller error:', error);
    return res.status(500).json({
      success: false,
      error: 'server_error',
      message: 'There was an error generating the recipe. Please try again later.',
    });
  }
};
