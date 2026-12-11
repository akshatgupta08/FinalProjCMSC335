# RecipeBox — Recipe Discovery & Personal Cookbook
**Submitted by:** Akshat Gupta (agupta39)

**Group Members:** Akshat Gupta (agupta39)


**App Description:** A recipe discovery and personal cookbook app where users can search thousands of recipes by name or category using TheMealDB API, view full details with ingredients and instructions, and save favorites to a personal MongoDB-backed cookbook with their own notes and star ratings.

**YouTube Video Link:** *https://www.youtube.com/watch?v=F4JMs6tLa5o*

**APIs:** [TheMealDB](https://www.themealdb.com/api.php) — Free meal/recipe database API providing recipe details, ingredients, categories, and instructional YouTube videos.

**Contact Email:** akshatvasu2005@gmail.com


**Deployed App Link:** *https://finalprojcmsc335.onrender.com/*

---

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Edit `.env` and replace the placeholder with your MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/recipeCookbook?retryWrites=true&w=majority
PORT=3000
```

> **Important:** Create a new MongoDB Atlas cluster and database user specifically for this project, as required by the assignment.

### 3. Run the App

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## Project Structure

```
Final Project/
├── public/
│   ├── css/style.css        # Stylesheet with Google Font (Poppins)
│   └── js/main.js           # Client-side JS
├── routes/
│   ├── index.js             # Home page route
│   ├── recipes.js           # Search & recipe detail routes
│   └── cookbook.js          # CRUD routes for saved recipes
├── models/
│   └── SavedRecipe.js       # Mongoose model
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs            # Home page
│   ├── search.ejs           # Search results
│   ├── recipe.ejs           # Recipe detail + save form
│   ├── cookbook.ejs         # Personal cookbook
│   ├── edit.ejs             # Edit notes form
│   └── error.ejs            # Error page
├── app.js                   # Express app entry point
├── package.json
└── .env                     # Environment variables (not committed)
```

## Requirements Checklist

- [x] Node.js / Express.js application
- [x] express.Router() used for all route files
- [x] Mongoose for MongoDB interaction
- [x] Data stored and retrieved from MongoDB (SavedRecipe model)
- [x] Forms: search form, save recipe form (notes + rating), edit form
- [x] CSS file with background-color, color, font-size properties
- [x] Google Font (Poppins) loaded via @import
- [x] External API: TheMealDB (search, categories, recipe details)
- [ ] Deployed online (add Render link above)
