import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import IngredientInput from './components/IngredientInput.jsx';
import RecipeCard from './components/RecipeCard.jsx';
import Loader from './components/Loader.jsx';
import ErrorState from './components/ErrorState.jsx';
import EmptyState from './components/EmptyState.jsx';
import Footer from './components/Footer.jsx';
import { generateRecipeAPI } from './services/api.js';

export default function App() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ingredientsText, setIngredientsText] = useState('');

  const abortControllerRef = useRef(null);

  // Clean up any ongoing network request on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleGenerateRecipe = async (input) => {
    // Save input in state so we can use it for retries if needed
    setIngredientsText(input);

    // Cancel any previous active request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create a new AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const response = await generateRecipeAPI(input, controller.signal);
      const data = response.data;

      if (data.success) {
        if (data.isInsufficient) {
          setError({
            type: 'insufficient_ingredients',
            message: data.message,
          });
        } else {
          setRecipe(data.recipe);
        }
      } else {
        setError({
          type: data.error || 'server_error',
          message: data.message || 'There was an issue processing your request.',
        });
      }
    } catch (err) {
      // Check if the error is due to request cancellation
      if (axios.isCancel(err)) {
        console.log('Request was cancelled because a newer one was started.');
        return; // Early return: do not modify state
      }

      let errorType = 'server_error';
      let errorMsg = 'An unexpected error occurred. Please try again.';

      if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        errorType = 'timeout';
        errorMsg = 'The request timed out. Please try again.';
      } else if (!err.response) {
        errorType = 'network_error';
        errorMsg = 'Could not connect to the server. Please check your internet connection.';
      } else {
        const serverData = err.response.data;
        errorType = serverData?.error || errorType;
        errorMsg = serverData?.message || errorMsg;
      }

      setError({
        type: errorType,
        message: errorMsg,
      });
    } finally {
      // Only set loading to false if this request matches the current controller reference
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleRetry = () => {
    if (ingredientsText) {
      handleGenerateRecipe(ingredientsText);
    }
  };

  const handleReset = () => {
    setRecipe(null);
    setError(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* Ingredient input is always visible to make modifications easy */}
        <section className="space-y-6">
          {!recipe && <Hero />}
          <IngredientInput onSubmit={handleGenerateRecipe} isLoading={loading} />
        </section>

        {/* Dynamic State Rendering */}
        <section className="pb-12">
          {loading && <Loader />}
          
          {!loading && error && (
            <ErrorState
              errorType={error.type}
              message={error.message}
              onRetry={handleRetry}
            />
          )}

          {!loading && !error && recipe && (
            <RecipeCard recipe={recipe} onReset={handleReset} />
          )}

          {!loading && !error && !recipe && <EmptyState />}
        </section>

      </main>

      <Footer />
    </div>
  );
}
