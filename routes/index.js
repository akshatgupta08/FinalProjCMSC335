const express = require('express');
const router = express.Router();
const axios = require('axios');

const MEALDB_BASE = 'https://www.themealdb.com/api/json/v1/1';
const axiosConfig = { timeout: 10000 };

router.get('/', async (req, res) => {
  try {
    const [categoriesRes, randomRes] = await Promise.all([
      axios.get(`${MEALDB_BASE}/categories.php`, axiosConfig),
      axios.get(`${MEALDB_BASE}/random.php`, axiosConfig)
    ]);

    const categories = categoriesRes.data.categories.slice(0, 8);
    const featuredMeal = randomRes.data.meals[0];

    res.render('index', { title: 'RecipeBox - Discover & Save Recipes', categories, featuredMeal });
  } catch (err) {
    console.error('Home page error:', err.message, err.code);
    res.render('index', { title: 'RecipeBox - Discover & Save Recipes', categories: [], featuredMeal: null });
  }
});

module.exports = router;
