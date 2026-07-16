import express from 'express';
import { generateRecipe } from '../controllers/recipeController.js';

const router = express.Router();

// POST /api/recipe
router.post('/recipe', generateRecipe);

export default router;
