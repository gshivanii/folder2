// =========================
// RECIPE DATA ARRAY
// =========================

const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 25,
    difficulty: "easy",
    description: "Simple pasta tossed in garlic butter and herbs.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Classic Omelette",
    time: 15,
    difficulty: "easy",
    description: "Fluffy omelette with cheese and vegetables.",
    category: "breakfast"
  },
  {
    id: 3,
    title: "Chicken Fried Rice",
    time: 35,
    difficulty: "medium",
    description: "Stir fried rice with chicken, eggs and veggies.",
    category: "rice"
  },
  {
    id: 4,
    title: "Paneer Butter Masala",
    time: 50,
    difficulty: "medium",
    description: "Creamy tomato curry with paneer cubes.",
    category: "curry"
  },
  {
    id: 5,
    title: "Beef Wellington",
    time: 90,
    difficulty: "hard",
    description: "Tender beef wrapped in pastry and baked.",
    category: "meat"
  },
  {
    id: 6,
    title: "Biryani",
    time: 75,
    difficulty: "hard",
    description: "Layered rice dish cooked with spices and meat.",
    category: "rice"
  },
  {
    id: 7,
    title: "Caesar Salad",
    time: 20,
    difficulty: "easy",
    description: "Fresh lettuce with Caesar dressing and croutons.",
    category: "salad"
  },
  {
    id: 8,
    title: "Lasagna",
    time: 70,
    difficulty: "medium",
    description: "Layered pasta baked with meat sauce and cheese.",
    category: "pasta"
  }
];

// =========================
// DOM SELECTION
// =========================

const recipeContainer = document.querySelector("#recipe-container");

// =========================
// CREATE RECIPE CARD FUNCTION
// =========================

const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>
    </div>
  `;
};

// =========================
// RENDER RECIPES FUNCTION
// =========================

const renderRecipes = (recipesArray) => {
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipesHTML;
};

// =========================
// INITIALIZE APP
// =========================

renderRecipes(recipes);
