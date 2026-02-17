// ==========================
// ORIGINAL DATA (DO NOT MUTATE)
// ==========================

const recipes = [
  { id: 1, title: "Garlic Butter Pasta", time: 25, difficulty: "easy", description: "Simple pasta tossed in garlic butter.", category: "pasta" },
  { id: 2, title: "Classic Omelette", time: 15, difficulty: "easy", description: "Fluffy omelette with veggies.", category: "breakfast" },
  { id: 3, title: "Chicken Fried Rice", time: 35, difficulty: "medium", description: "Rice stir fried with chicken.", category: "rice" },
  { id: 4, title: "Paneer Butter Masala", time: 50, difficulty: "medium", description: "Creamy tomato paneer curry.", category: "curry" },
  { id: 5, title: "Beef Wellington", time: 90, difficulty: "hard", description: "Tender beef baked in pastry.", category: "meat" },
  { id: 6, title: "Biryani", time: 75, difficulty: "hard", description: "Layered rice with spices and meat.", category: "rice" },
  { id: 7, title: "Caesar Salad", time: 20, difficulty: "easy", description: "Fresh salad with dressing.", category: "salad" },
  { id: 8, title: "Lasagna", time: 70, difficulty: "medium", description: "Layered pasta with cheese.", category: "pasta" }
];

// ==========================
// STATE
// ==========================

let currentFilter = "all";
let currentSort = "none";

// ==========================
// DOM
// ==========================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ==========================
// PURE FILTER FUNCTION
// ==========================

const filterRecipes = (recipesArray, filterType) => {
  if (filterType === "easy") return recipesArray.filter(r => r.difficulty === "easy");
  if (filterType === "medium") return recipesArray.filter(r => r.difficulty === "medium");
  if (filterType === "hard") return recipesArray.filter(r => r.difficulty === "hard");
  if (filterType === "quick") return recipesArray.filter(r => r.time < 30);
  return recipesArray;
};

// ==========================
// PURE SORT FUNCTION
// ==========================

const sortRecipes = (recipesArray, sortType) => {

  if (sortType === "name") {
    return [...recipesArray].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sortType === "time") {
    return [...recipesArray].sort((a, b) =>
      a.time - b.time
    );
  }

  return recipesArray;
};

// ==========================
// CARD TEMPLATE
// ==========================

const createRecipeCard = (recipe) => `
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

// ==========================
// RENDER FUNCTION
// ==========================

const renderRecipes = (recipesArray) => {
  recipeContainer.innerHTML =
    recipesArray.map(createRecipeCard).join("");
};

// ==========================
// CENTRAL UPDATE FLOW
// ==========================

const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};

// ==========================
// EVENTS
// ==========================

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentSort = btn.dataset.sort;
    updateDisplay();
  });
});

// ==========================
// INITIAL LOAD
// ==========================

updateDisplay();
