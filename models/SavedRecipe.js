const mongoose = require('mongoose');

const savedRecipeSchema = new mongoose.Schema({
  mealId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, default: 'Uncategorized' },
  area: { type: String, default: '' },
  image: { type: String, default: '' },
  notes: { type: String, default: '' },
  rating: { type: Number, min: 1, max: 5, default: 3 },
  savedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SavedRecipe', savedRecipeSchema);
