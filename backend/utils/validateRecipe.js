/**
 * Validates the recipe JSON returned by Gemini against the strict schema.
 * Supports both standard recipe and insufficient ingredients schemas.
 * 
 * @param {Object} data - The parsed JSON object.
 * @returns {Object} { isValid: boolean, error: string|null, isInsufficient: boolean }
 */
export const validateRecipe = (data) => {
  if (!data || typeof data !== 'object') {
    return { isValid: false, error: 'Data is not a valid JSON object', isInsufficient: false };
  }

  // Case 1: Insufficient Ingredients Schema
  if (data.isInsufficient === true) {
    if (!Array.isArray(data.missingIngredients)) {
      return { isValid: false, error: 'missingIngredients must be an array of strings', isInsufficient: true };
    }
    if (typeof data.message !== 'string' || !data.message.trim()) {
      return { isValid: false, error: 'message must be a non-empty string', isInsufficient: true };
    }
    return { isValid: true, error: null, isInsufficient: true };
  }

  // Case 2: Standard Recipe Schema
  const requiredFields = ['recipeTitle', 'description', 'cookTime', 'difficulty', 'servings', 'ingredients', 'steps', 'ingredientSwaps', 'nutrition'];
  
  for (const field of requiredFields) {
    if (!(field in data)) {
      return { isValid: false, error: `Missing required field: ${field}`, isInsufficient: false };
    }
  }

  if (typeof data.recipeTitle !== 'string' || !data.recipeTitle.trim()) {
    return { isValid: false, error: 'recipeTitle must be a non-empty string', isInsufficient: false };
  }

  if (typeof data.description !== 'string' || !data.description.trim()) {
    return { isValid: false, error: 'description must be a non-empty string', isInsufficient: false };
  }

  if (typeof data.cookTime !== 'string' || !data.cookTime.trim()) {
    return { isValid: false, error: 'cookTime must be a non-empty string', isInsufficient: false };
  }

  if (typeof data.difficulty !== 'string' || !data.difficulty.trim()) {
    return { isValid: false, error: 'difficulty must be a non-empty string', isInsufficient: false };
  }

  if (typeof data.servings !== 'number' || data.servings <= 0) {
    return { isValid: false, error: 'servings must be a positive number', isInsufficient: false };
  }

  // Validate ingredients
  if (!Array.isArray(data.ingredients) || data.ingredients.length === 0) {
    return { isValid: false, error: 'ingredients must be a non-empty array', isInsufficient: false };
  }
  for (let i = 0; i < data.ingredients.length; i++) {
    const ing = data.ingredients[i];
    if (!ing || typeof ing !== 'object' || !ing.name || !ing.quantity) {
      return { isValid: false, error: `Ingredient at index ${i} must have a name and quantity`, isInsufficient: false };
    }
  }

  // Validate steps
  if (!Array.isArray(data.steps) || data.steps.length === 0) {
    return { isValid: false, error: 'steps must be a non-empty array', isInsufficient: false };
  }
  for (let i = 0; i < data.steps.length; i++) {
    const step = data.steps[i];
    if (!step || typeof step !== 'object' || typeof step.stepNumber !== 'number' || !step.instruction) {
      return { isValid: false, error: `Step at index ${i} must have a stepNumber and instruction`, isInsufficient: false };
    }
  }

  // Validate ingredientSwaps
  if (!Array.isArray(data.ingredientSwaps)) {
    return { isValid: false, error: 'ingredientSwaps must be an array', isInsufficient: false };
  }
  for (let i = 0; i < data.ingredientSwaps.length; i++) {
    const swap = data.ingredientSwaps[i];
    if (!swap || typeof swap !== 'object' || !swap.original || !swap.replacement) {
      return { isValid: false, error: `Swap at index ${i} must have original and replacement fields`, isInsufficient: false };
    }
  }

  // Validate nutrition
  const nut = data.nutrition;
  if (!nut || typeof nut !== 'object') {
    return { isValid: false, error: 'nutrition must be an object', isInsufficient: false };
  }
  const nutFields = ['calories', 'protein', 'carbs', 'fat'];
  for (const field of nutFields) {
    if (!(field in nut)) {
      return { isValid: false, error: `Nutrition must contain ${field}`, isInsufficient: false };
    }
  }

  return { isValid: true, error: null, isInsufficient: false };
};
