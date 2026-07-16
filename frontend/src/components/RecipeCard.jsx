import React, { useState, useEffect } from 'react';
import { Clock, BarChart, Apple, ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import ServingAdjuster from './ServingAdjuster.jsx';
import IngredientList from './IngredientList.jsx';
import StepChecklist from './StepChecklist.jsx';
import SwapSuggestions from './SwapSuggestions.jsx';

export default function RecipeCard({ recipe, onReset }) {
  const [currentServings, setCurrentServings] = useState(recipe.servings || 2);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  // Sync servings when a new recipe is loaded
  useEffect(() => {
    if (recipe.servings) {
      setCurrentServings(recipe.servings);
    }
    setIsDescExpanded(false);
  }, [recipe]);

  const handleIncrement = () => {
    setCurrentServings(prev => Math.min(prev + 1, 20));
  };

  const handleDecrement = () => {
    setCurrentServings(prev => Math.max(prev - 1, 1));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={onReset}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors focus:outline-none"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Generate another recipe</span>
      </button>

      {/* Main Recipe Card */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
        
        {/* Title & Description Section */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {recipe.recipeTitle}
          </h2>
          
          <div className="relative">
            <p className={`text-slate-600 text-sm sm:text-base leading-relaxed ${!isDescExpanded ? 'line-clamp-2' : ''}`}>
              {recipe.description}
            </p>
            {recipe.description && recipe.description.length > 100 && (
              <button
                onClick={() => setIsDescExpanded(!isDescExpanded)}
                className="mt-1 flex items-center space-x-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 focus:outline-none"
              >
                <span>{isDescExpanded ? 'Read Less' : 'Read More'}</span>
                {isDescExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* Info Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-100/80">
          <div className="flex items-center space-x-2.5 p-2 justify-center sm:justify-start">
            <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Cook Time</p>
              <p className="text-sm font-bold text-slate-800">{recipe.cookTime || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 p-2 justify-center sm:justify-start">
            <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
              <BarChart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Difficulty</p>
              <p className="text-sm font-bold text-slate-800">{recipe.difficulty || 'Easy'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 p-2 justify-center sm:justify-start">
            <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
              <Apple className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Calories</p>
              <p className="text-sm font-bold text-slate-800">{recipe.nutrition?.calories || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 p-2 justify-center sm:justify-start">
            <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
              <Clock className="h-5 w-5" /> {/* Note: fallback placeholder for servings */}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Default Servings</p>
              <p className="text-sm font-bold text-slate-800">{recipe.servings || 2}</p>
            </div>
          </div>
        </div>

        {/* Dual Panel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Left Column (Inputs, Scale, Swaps, Nutrition) */}
          <div className="md:col-span-1 space-y-6">
            
            {/* Serving Adjuster */}
            <ServingAdjuster
              servings={currentServings}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
            />

            {/* Scaled Ingredients List */}
            <IngredientList
              ingredients={recipe.ingredients || []}
              currentServings={currentServings}
              originalServings={recipe.servings || 2}
            />

            {/* Nutrition Box */}
            {recipe.nutrition && (
              <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-4 space-y-3">
                <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Nutrition Info</h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                  <div className="bg-white border border-slate-200/40 p-2.5 rounded-xl text-center">
                    <span className="block text-[10px] text-slate-400 uppercase">Protein</span>
                    <span className="font-bold text-slate-800 text-sm">{recipe.nutrition.protein || '0g'}</span>
                  </div>
                  <div className="bg-white border border-slate-200/40 p-2.5 rounded-xl text-center">
                    <span className="block text-[10px] text-slate-400 uppercase">Carbs</span>
                    <span className="font-bold text-slate-800 text-sm">{recipe.nutrition.carbs || '0g'}</span>
                  </div>
                  <div className="bg-white border border-slate-200/40 p-2.5 rounded-xl text-center col-span-2">
                    <span className="block text-[10px] text-slate-400 uppercase">Fat</span>
                    <span className="font-bold text-slate-800 text-sm">{recipe.nutrition.fat || '0g'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Substitution Swaps */}
            <SwapSuggestions swaps={recipe.ingredientSwaps || []} />
          </div>

          {/* Right Column (Cooking Steps Checklist) */}
          <div className="md:col-span-2 space-y-6">
            <StepChecklist steps={recipe.steps || []} />
          </div>
        </div>

        {/* Generate Again Button */}
        <div className="pt-4 border-t border-slate-100 flex justify-center">
          <button
            onClick={onReset}
            className="bg-emerald-600 text-white hover:bg-emerald-700 font-bold px-6 py-3 rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/20 active:scale-98"
          >
            Generate Again
          </button>
        </div>
      </div>
    </div>
  );
}
