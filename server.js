const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const dataFilePath = path.join(__dirname, "data", "recipes.json");

// Helper: Read Recipes
const readRecipes = () => {
  try {
    const data = fs.readFileSync(dataFilePath, "utf8");
    return JSON.parse(data || "[]");
  } catch (error) {
    return [];
  }
};

// Helper: Write Recipes
const writeRecipes = (recipes) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(recipes, null, 2), "utf8");
};

// Task 1: POST /api/recipes
app.post("/api/recipes", (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Missing required fields." });
  }

  const recipes = readRecipes();

  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || "",
    difficulty: difficulty || "medium",
  };

  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});

// Task 2: GET /api/recipes
app.get("/api/recipes", (req, res) => {
  const recipes = readRecipes();
  res.json(recipes);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
