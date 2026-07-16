/**
 * Normalizes user ingredients string by splitting on commas or newlines,
 * trimming whitespace, and filtering out empty lines.
 * 
 * @param {string} input - Raw text input from textarea
 * @returns {string[]} - Array of clean ingredient names
 */
export const normalizeIngredients = (input) => {
  if (!input || typeof input !== 'string') return [];
  return input
    .split(/[,\n]/)
    .map(item => item.trim())
    .filter(item => item.length > 0);
};

/**
 * Parses a fractional or decimal string (e.g. "1 1/2", "3/4", "1.5", "2") into a decimal number.
 * 
 * @param {string} str - The numeric string.
 * @returns {number} - The parsed decimal value.
 */
export const fractionToDecimal = (str) => {
  const cleanStr = str.trim();
  
  if (cleanStr.includes(' ')) {
    const parts = cleanStr.split(/\s+/);
    return parseFloat(parts[0]) + fractionToDecimal(parts[1]);
  }
  
  if (cleanStr.includes('/')) {
    const parts = cleanStr.split('/');
    const numerator = parseFloat(parts[0]);
    const denominator = parseFloat(parts[1]);
    if (denominator === 0) return 0;
    return numerator / denominator;
  }
  
  const parsed = parseFloat(cleanStr);
  return isNaN(parsed) ? 0 : parsed;
};

/**
 * Converts a decimal number back into a user-friendly fraction or decimal representation.
 * 
 * @param {number} val - The decimal number to format.
 * @returns {string} - A clean recipe quantity string.
 */
export const decimalToFraction = (val) => {
  if (val <= 0) return '';
  if (val % 1 === 0) return val.toString();
  
  const whole = Math.floor(val);
  const frac = val - whole;
  const tolerance = 0.05; // Friendly check for common cooking increments

  const commonFractions = [
    { decimal: 0.25, string: '1/4' },
    { decimal: 0.33, string: '1/3' },
    { decimal: 0.50, string: '1/2' },
    { decimal: 0.66, string: '2/3' },
    { decimal: 0.75, string: '3/4' },
  ];

  for (const f of commonFractions) {
    if (Math.abs(frac - f.decimal) < tolerance) {
      return whole > 0 ? `${whole} ${f.string}` : f.string;
    }
  }

  // Fallback to max 2 decimal places, trimming trailing zeros
  return val.toFixed(2).replace(/\.?0+$/, '');
};

/**
 * Scales an ingredient quantity string based on the servings ratio.
 * E.g. "1/2 cup" for 2 servings scaled to 4 servings (ratio = 2) becomes "1 cup".
 * Handles edge cases like "pinch", "to taste", "optional" with no numeric values.
 * 
 * @param {string} quantityStr - The quantity string (e.g., "1/2 cup", "2 cloves", "to taste")
 * @param {number} currentServings - Selected serving size
 * @param {number} originalServings - Default serving size in original recipe
 * @returns {string} - The scaled quantity string
 */
export const scaleQuantity = (quantityStr, currentServings, originalServings) => {
  if (!quantityStr) return '';
  
  const ratio = currentServings / originalServings;
  if (ratio === 1) return quantityStr;

  // Regex to match integers, decimals, fractions (like 1/2) and mixed numbers (like 1 1/2) at the start
  const numberRegex = /^(\d+\s+\d+\/\d+|\d+\/\d+|\d+\.\d+|\d+)/;
  const match = quantityStr.trim().match(numberRegex);

  if (!match) {
    // If no numeric value is found (e.g., "pinch", "to taste"), return original string
    return quantityStr;
  }

  const numberPart = match[1];
  const textPart = quantityStr.trim().slice(numberPart.length);

  const decimalVal = fractionToDecimal(numberPart);
  const scaledVal = decimalVal * ratio;
  const formattedNumber = decimalToFraction(scaledVal);

  return `${formattedNumber}${textPart}`;
};
