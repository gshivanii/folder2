// ===============================
// IIFE MODULE
// ===============================

const RecipeApp = (() => {

  // ===============================
  // DATA
  // ===============================

  const recipes = [
    {
      id: 1,
      title: "Garlic Butter Pasta",
      time: 25,
      difficulty: "easy",
      description: "Simple garlic butter pasta.",
      ingredients: ["Pasta", "Garlic", "Butter", "Salt"],
      steps: [
        "Boil pasta",
        "Cook garlic in butter",
        "Mix pasta with sauce"
      ]
    },

    {
      id: 2,
      title: "Chicken Fried Rice",
      time: 35,
      difficulty: "medium",
      description: "Fried rice with chicken.",
      ingredients: ["Rice", "Chicken", "Egg", "Soy Sauce"],
      steps: [
        "Cook chicken",
        {
          step: "Prepare rice mixture",
          substeps: [
            "Scramble eggs",
            "Add rice",
            "Add soy sauce"
          ]
        },
        "Mix everything"
      ]
    },

    {
      id: 3,
      title: "Biryani",
      time: 75,
      difficulty: "hard",
      description: "Layered rice and meat dish.",
      ingredients: ["Rice", "Chicken", "Spices", "Onions"],
      steps: [
        "Cook rice partially",
        {
          step: "Prepare masala",
          substeps: [
            "Fry onions",
            "Add spices",
            {
              step: "Cook chicken gravy",
              substeps: ["Add chicken", "Cook until soft"]
            }
          ]
        },
        "Layer rice and masala",
        "Cook on low flame"
      ]
    }
  ];

  // ===============================
  // STATE
  // ===============================

  let currentFilter = "all";
  let currentSort = "none";

  // ===============================
  // DOM
  // ===============================

  const recipeContainer = document.querySelector("#recipe-container");

  // ===============================
  // FILTER
  // ===============================

  const filterRecipes = (arr, filter) => {
    if (filter === "easy") return arr.filter(r => r.difficulty === "easy");
    if (filter === "medium") return arr.filter(r => r.difficulty === "medium");
    if (filter === "hard") return arr.filter(r => r.difficulty === "hard");
    if (filter === "quick") return arr.filter(r => r.time < 30);
    return arr;
  };

  // ===============================
  // SORT
  // ===============================

  const sortRecipes = (arr, sortType) => {
    if (sortType === "name") return [...arr].sort((a,b)=>a.title.localeCompare(b.title));
    if (sortType === "time") return [...arr].sort((a,b)=>a.time-b.time);
    return arr;
  };

  // ===============================
  // RECURSIVE STEP RENDER
  // ===============================

  const renderStepsRecursive = (steps) => {
    return `
      <ul>
        ${steps.map(step => {
          if (typeof step === "string") {
            return `<li>${step}</li>`;
          }
          return `
            <li>
              ${step.step}
              ${renderStepsRecursive(step.substeps)}
            </li>
          `;
        }).join("")}
      </ul>
    `;
  };

  // ===============================
  // CARD TEMPLATE
  // ===============================

  const createCard = (recipe) => `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>

      <button class="toggle-btn" data-action="steps">
        Show Steps
      </button>

      <button class="toggle-btn" data-action="ingredients">
        Show Ingredients
      </button>

      <div class="recipe-details hidden" data-section="steps">
        ${renderStepsRecursive(recipe.steps)}
      </div>

      <div class="recipe-details hidden" data-section="ingredients">
        <ul>
          ${recipe.ingredients.map(i=>`<li>${i}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  // ===============================
  // RENDER
  // ===============================

  const renderRecipes = (arr) => {
    recipeContainer.innerHTML = arr.map(createCard).join("");
  };

  // ===============================
  // UPDATE FLOW
  // ===============================

  const updateDisplay = () => {
    const filtered = filterRecipes(recipes, currentFilter);
    const sorted = sortRecipes(filtered, currentSort);
    renderRecipes(sorted);
  };

  // ===============================
  // EVENT DELEGATION
  // ===============================

  document.addEventListener("click", (e) => {

    // FILTER
    if (e.target.dataset.filter) {
      currentFilter = e.target.dataset.filter;
      updateDisplay();
    }

    // SORT
    if (e.target.dataset.sort) {
      currentSort = e.target.dataset.sort;
      updateDisplay();
    }

    // TOGGLE DETAILS
    if (e.target.dataset.action) {
      const card = e.target.closest(".recipe-card");
      const section = card.querySelector(
        `[data-section="${e.target.dataset.action}"]`
      );
      section.classList.toggle("hidden");
    }

  });

  // ===============================
  // INIT
  // ===============================

  const init = () => updateDisplay();

  return { init };

})();

// ===============================
// START APP
// ===============================

RecipeApp.init();
