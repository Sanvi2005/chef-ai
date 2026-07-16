import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import recipeRoutes from './routes/recipe.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse JSON request body
app.use(express.json());

// Routes
app.use('/api', recipeRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'ChefAI Backend is healthy and running.' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'not_found', message: 'Endpoint not found.' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    error: 'internal_error',
    message: 'An unexpected internal error occurred on the server.',
  });
});

// Start listening
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`ChefAI Server is running on port ${PORT}`);
  });
}

export default app;
