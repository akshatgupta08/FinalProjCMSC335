const express = require('express');
const router = express.Router();
const axios = require('axios');
const SavedRecipe = require('../models/SavedRecipe');

const MEALDB_BASE = 'https://www.themealdb.com/api/json/v1/1';
const axiosConfig = { timeout: 10000 };

// Search recipes
router.get('/search', async (req, res) => {
  const query = req.query.q ? req.query.q.trim() : '';
  const category = req.query.category ? req.query.category.trim() : '';
  let meals = [];
  let searchType = '';

  try {
    if (category) {
      const response = await axios.get(`${MEALDB_BASE}/filter.php?c=${encodeURIComponent(category)}`, axiosConfig);
      meals = response.data.meals || [];
      searchType = `Category: ${category}`;
    } else if (query) {
      const response = await axios.get(`${MEALDB_BASE}/search.php?s=${encodeURIComponent(query)}`, axiosConfig);
      meals = response.data.meals || [];
      searchType = `"${query}"`;
    }
  } catch (err) {
    console.error('Search error:', err.message, err.code);
  }

  res.render('search', {
    title: 'Search Recipes - RecipeBox',
    meals,
    query,
    category,
    searchType
  });
});

// View single recipe
router.get('/:id', async (req, res) => {
  try {
    const response = await axios.get(`${MEALDB_BASE}/lookup.php?i=${req.params.id}`, axiosConfig);
    const meal = response.data.meals ? response.data.meals[0] : null;

    if (!meal) {
      return res.status(404).render('error', { title: 'Recipe Not Found', message: 'That recipe could not be found.' });
    }

    // Build ingredient list
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient: ingredient.trim(), measure: measure ? measure.trim() : '' });
      }
    }

    // Check if already saved
    const isSaved = await SavedRecipe.findOne({ mealId: req.params.id });

    res.render('recipe', {
      title: `${meal.strMeal} - RecipeBox`,
      meal,
      ingredients,
      isSaved: !!isSaved,
      savedRecipe: isSaved
    });
  } catch (err) {
    console.error('Recipe detail error:', err.message, err.code);
    res.status(500).render('error', { title: 'Server Error', message: 'Could not load recipe.' });
  }
});

module.exports = router;
