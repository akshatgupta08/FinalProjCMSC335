const express = require('express');
const router = express.Router();
const SavedRecipe = require('../models/SavedRecipe');

// View all saved recipes
router.get('/', async (req, res) => {
  try {
    const savedRecipes = await SavedRecipe.find().sort({ savedAt: -1 });
    res.render('cookbook', {
      title: 'My Cookbook - RecipeBox',
      savedRecipes
    });
  } catch (err) {
    console.error('Cookbook fetch error:', err.message);
    res.status(500).render('error', { title: 'Server Error', message: 'Could not load your cookbook.' });
  }
});

// Save a recipe
router.post('/save', async (req, res) => {
  const { mealId, name, category, area, image, notes, rating } = req.body;

  try {
    const existing = await SavedRecipe.findOne({ mealId });
    if (existing) {
      return res.redirect(`/recipes/${mealId}?saved=already`);
    }

    const recipe = new SavedRecipe({
      mealId,
      name,
      category,
      area,
      image,
      notes: notes || '',
      rating: parseInt(rating) || 3
    });

    await recipe.save();
    res.redirect(`/recipes/${mealId}?saved=success`);
  } catch (err) {
    console.error('Save recipe error:', err.message);
    res.redirect(`/recipes/${mealId}?saved=error`);
  }
});

// Show edit form
router.get('/:id/edit', async (req, res) => {
  try {
    const recipe = await SavedRecipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).render('error', { title: 'Not Found', message: 'Recipe not found in your cookbook.' });
    }
    res.render('edit', { title: `Edit ${recipe.name} - RecipeBox`, recipe });
  } catch (err) {
    console.error('Edit form error:', err.message);
    res.status(500).render('error', { title: 'Server Error', message: 'Could not load edit form.' });
  }
});

// Update recipe notes/rating
router.post('/:id/edit', async (req, res) => {
  const { notes, rating } = req.body;
  try {
    await SavedRecipe.findByIdAndUpdate(req.params.id, {
      notes: notes || '',
      rating: parseInt(rating) || 3
    });
    res.redirect('/cookbook?updated=success');
  } catch (err) {
    console.error('Update recipe error:', err.message);
    res.redirect('/cookbook?updated=error');
  }
});

// Delete a recipe
router.post('/:id/delete', async (req, res) => {
  try {
    await SavedRecipe.findByIdAndDelete(req.params.id);
    res.redirect('/cookbook?deleted=success');
  } catch (err) {
    console.error('Delete recipe error:', err.message);
    res.redirect('/cookbook?deleted=error');
  }
});

module.exports = router;
