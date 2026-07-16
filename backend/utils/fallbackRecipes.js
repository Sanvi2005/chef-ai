/**
 * Local Fallback Recipe Database
 * Contains standard templates that conform strictly to the recipe schema.
 */

const FALLBACK_RECIPES = [
  {
    keywords: ['egg', 'eggs', 'butter'],
    recipeTitle: 'Staple Scrambled Eggs',
    description: 'A quick, creamy scramble of fresh eggs cooked gently in warm melted butter. A perfect, high-protein staple dish.',
    cookTime: '5 mins',
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { name: 'Eggs', quantity: '4 large', adjustedQuantity: '4 large' },
      { name: 'Butter', quantity: '1 tbsp', adjustedQuantity: '1 tbsp' },
      { name: 'Salt & Pepper', quantity: 'to taste', adjustedQuantity: 'to taste' },
    ],
    steps: [
      { stepNumber: 1, instruction: 'Crack the eggs into a bowl, add a pinch of salt and pepper, and whisk until fully blended.' },
      { stepNumber: 2, instruction: 'Melt the butter in a non-stick skillet over medium-low heat.' },
      { stepNumber: 3, instruction: 'Pour in the whisked eggs and stir slowly with a spatula until soft, creamy curds form. Serve immediately.' },
    ],
    ingredientSwaps: [
      { original: 'Butter', replacement: 'Olive oil or margarine' },
      { original: 'Eggs', replacement: 'Tofu scramble (for a vegan alternative)' },
    ],
    nutrition: {
      calories: '220 kcal',
      protein: '14g',
      carbs: '1g',
      fat: '18g',
    },
  },
  {
    keywords: ['bread', 'cheese', 'butter'],
    recipeTitle: 'Classic Grilled Cheese Sandwich',
    description: 'Crispy, buttery toasted bread encasing warm, melted gooey cheese. The ultimate quick comfort food.',
    cookTime: '8 mins',
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { name: 'Bread slices', quantity: '4 slices', adjustedQuantity: '4 slices' },
      { name: 'Cheese (Cheddar or American)', quantity: '4 slices', adjustedQuantity: '4 slices' },
      { name: 'Butter', quantity: '1.5 tbsp', adjustedQuantity: '1.5 tbsp' },
    ],
    steps: [
      { stepNumber: 1, instruction: 'Spread butter evenly on one side of each bread slice.' },
      { stepNumber: 2, instruction: 'Place cheese slices between the unbuttered sides of two bread slices.' },
      { stepNumber: 3, instruction: 'Grill in a hot skillet over medium heat for 3-4 minutes on each side until bread is golden and cheese is melted.' },
    ],
    ingredientSwaps: [
      { original: 'Butter', replacement: 'Mayonnaise (gives an incredibly crispy crust)' },
      { original: 'Cheese', replacement: 'Vegan cheese slices' },
    ],
    nutrition: {
      calories: '390 kcal',
      protein: '12g',
      carbs: '28g',
      fat: '24g',
    },
  },
  {
    keywords: ['tomato', 'tomatoes', 'onion', 'bread', 'oil'],
    recipeTitle: 'Rustic Tomato Bruschetta',
    description: 'Crisp toasted bread topped with a fresh, seasoned mixture of ripe tomatoes, onions, garlic, and rich olive oil.',
    cookTime: '10 mins',
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { name: 'Bread slices', quantity: '4 thick slices', adjustedQuantity: '4 thick slices' },
      { name: 'Ripe Tomatoes (diced)', quantity: '2 medium', adjustedQuantity: '2 medium' },
      { name: 'Onion (finely chopped)', quantity: '1/4 cup', adjustedQuantity: '1/4 cup' },
      { name: 'Olive Oil', quantity: '2 tbsp', adjustedQuantity: '2 tbsp' },
      { name: 'Garlic cloves', quantity: '2 cloves', adjustedQuantity: '2 cloves' },
    ],
    steps: [
      { stepNumber: 1, instruction: 'Toss diced tomatoes, chopped onion, and olive oil in a bowl with a pinch of salt and pepper.' },
      { stepNumber: 2, instruction: 'Toast or grill the bread slices until crisp. Lightly rub the top of each hot bread slice with a cut garlic clove.' },
      { stepNumber: 3, instruction: 'Spoon the seasoned tomato mixture onto the toasted bread slices and serve immediately.' },
    ],
    ingredientSwaps: [
      { original: 'Onion', replacement: 'Fresh basil or green onions' },
      { original: 'Olive Oil', replacement: 'Avocado oil' },
    ],
    nutrition: {
      calories: '180 kcal',
      protein: '4g',
      carbs: '22g',
      fat: '9g',
    },
  },
];

/**
 * Searches user ingredients and returns a matching fallback recipe template.
 * If no specific template is found, generates a generic stir-fry using the user's ingredients.
 * 
 * @param {string} ingredientsString - comma or newline separated ingredients.
 * @returns {Object} - A complete recipe JSON object.
 */
export const getLocalFallbackRecipe = (ingredientsString) => {
  const normalizedInput = ingredientsString.toLowerCase();
  const inputList = normalizedInput
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  // Search for a keyword match in the templates
  for (const recipe of FALLBACK_RECIPES) {
    const hasMatch = recipe.keywords.some((keyword) => normalizedInput.includes(keyword));
    if (hasMatch) {
      return { ...recipe, isFallback: true };
    }
  }

  // Generic Fallback generator: "Chef's Surprise Stir-Fry"
  // If user entered some custom ingredients, we include them dynamically in the list!
  const capitalizedIngredients = inputList.map(
    (item) => item.charAt(0).toUpperCase() + item.slice(1)
  );

  const fallbackIngredients = capitalizedIngredients.map((name) => ({
    name,
    quantity: 'to taste',
    adjustedQuantity: 'to taste',
  }));

  // Ensure there are at least some basic ingredients if they entered nonsense
  if (fallbackIngredients.length === 0) {
    fallbackIngredients.push({ name: 'Assorted Pantry Items', quantity: '1 cup', adjustedQuantity: '1 cup' });
  }

  // Add kitchen staple fallbacks
  fallbackIngredients.push(
    { name: 'Cooking Oil', quantity: '1 tbsp', adjustedQuantity: '1 tbsp' },
    { name: 'Salt & Pepper', quantity: 'to taste', adjustedQuantity: 'to taste' }
  );

  return {
    recipeTitle: "Chef's Surprise Stir-Fry",
    description: `A fast and healthy pan-fried medley highlighting: ${capitalizedIngredients.join(', ') || 'your pantry staples'}. Fast, simple, and satisfying.`,
    cookTime: '12 mins',
    difficulty: 'Easy',
    servings: 2,
    ingredients: fallbackIngredients,
    steps: [
      { stepNumber: 1, instruction: 'Prep all your ingredients by chopping them into bite-sized pieces.' },
      { stepNumber: 2, instruction: 'Heat cooking oil in a large pan or skillet over medium-high heat.' },
      { stepNumber: 3, instruction: 'Add ingredients starting with the hardest items (e.g. vegetables) first, stirring frequently.' },
      { stepNumber: 4, instruction: 'Add soft/leafy items or cooked proteins near the end. Season with salt, pepper, or soy sauce to taste.' },
    ],
    ingredientSwaps: [
      { original: 'Cooking Oil', replacement: 'Butter or sesame oil' },
    ],
    nutrition: {
      calories: '240 kcal',
      protein: '6g',
      carbs: '18g',
      fat: '14g',
    },
    isFallback: true,
  };
};
