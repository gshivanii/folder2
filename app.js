const RecipeApp = (() => {

/* ================= DATA ================= */

const recipes = [
{
id:1,
title:"Garlic Butter Pasta",
time:25,
difficulty:"easy",
description:"Simple pasta.",
ingredients:["Pasta","Garlic","Butter"],
steps:["Boil pasta","Cook garlic","Mix together"]
},
{
id:2,
title:"Chicken Fried Rice",
time:35,
difficulty:"medium",
description:"Rice with chicken.",
ingredients:["Rice","Chicken","Egg"],
steps:[
"Cook chicken",
{ step:"Prepare rice", substeps:["Add egg","Add rice","Add sauce"] }
]
},
{
id:3,
title:"Biryani",
time:75,
difficulty:"hard",
description:"Layered rice dish.",
ingredients:["Rice","Chicken","Spices"],
steps:[
"Cook rice",
{
step:"Cook masala",
substeps:[
"Fry onions",
{ step:"Cook chicken gravy", substeps:["Add chicken","Cook well"] }
]
}
]
}
];

/* ================= STATE ================= */

let currentFilter="all";
let currentSort="none";
let searchTerm="";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

/* ================= DOM ================= */

const container=document.querySelector("#recipe-container");
const searchInput=document.querySelector("#search-input");
const counter=document.querySelector("#recipe-counter");

/* ================= UTIL ================= */

const debounce=(fn,delay=300)=>{
let timer;
return (...args)=>{
clearTimeout(timer);
timer=setTimeout(()=>fn(...args),delay);
};
};

/* ================= FILTER ================= */

const filterRecipes=(arr)=>{
let result=[...arr];

if(currentFilter==="easy") result=result.filter(r=>r.difficulty==="easy");
if(currentFilter==="medium") result=result.filter(r=>r.difficulty==="medium");
if(currentFilter==="hard") result=result.filter(r=>r.difficulty==="hard");
if(currentFilter==="quick") result=result.filter(r=>r.time<30);
if(currentFilter==="favorites") result=result.filter(r=>favorites.includes(r.id));

if(searchTerm){
result=result.filter(r=>
r.title.toLowerCase().includes(searchTerm) ||
r.ingredients.join(" ").toLowerCase().includes(searchTerm)
);
}

return result;
};

/* ================= SORT ================= */

const sortRecipes=(arr)=>{
if(currentSort==="name"){
return [...arr].sort((a,b)=>a.title.localeCompare(b.title));
}
if(currentSort==="time"){
return [...arr].sort((a,b)=>a.time-b.time);
}
return arr;
};

/* ================= RECURSIVE STEPS ================= */

const renderSteps=(steps)=>`
<ul>
${steps.map(s=>{
if(typeof s==="string") return `<li>${s}</li>`;
return `<li>${s.step}${renderSteps(s.substeps)}</li>`;
}).join("")}
</ul>`;

/* ================= CARD ================= */

const createCard=(r)=>`
<div class="recipe-card" data-id="${r.id}">
<span class="favorite-btn ${favorites.includes(r.id)?"favorite":""}" data-fav="${r.id}">
❤
</span>

<h3>${r.title}</h3>

<div class="recipe-meta">
<span>${r.time} min</span>
<span class="difficulty ${r.difficulty}">${r.difficulty}</span>
</div>

<p>${r.description}</p>

<button data-toggle="steps">Steps</button>
<button data-toggle="ingredients">Ingredients</button>

<div class="recipe-details hidden" data-section="steps">
${renderSteps(r.steps)}
</div>

<div class="recipe-details hidden" data-section="ingredients">
<ul>${r.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul>
</div>
</div>
`;

/* ================= RENDER ================= */

const render=(list)=>{
container.innerHTML=list.map(createCard).join("");
counter.textContent=`Showing ${list.length} of ${recipes.length} recipes`;
};

/* ================= UPDATE ================= */

const update=()=>{
const filtered=filterRecipes(recipes);
const sorted=sortRecipes(filtered);
render(sorted);
};

/* ================= EVENTS ================= */

document.addEventListener("click",e=>{

if(e.target.dataset.filter){
currentFilter=e.target.dataset.filter;
update();
}

if(e.target.dataset.sort){
currentSort=e.target.dataset.sort;
update();
}

if(e.target.dataset.fav){
const id=Number(e.target.dataset.fav);
if(favorites.includes(id)){
favorites=favorites.filter(f=>f!==id);
}else{
favorites.push(id);
}
localStorage.setItem("favorites",JSON.stringify(favorites));
update();
}

if(e.target.dataset.toggle){
const card=e.target.closest(".recipe-card");
card.querySelector(`[data-section="${e.target.dataset.toggle}"]`)
.classList.toggle("hidden");
}

});

searchInput.addEventListener("input",
debounce(e=>{
searchTerm=e.target.value.toLowerCase();
update();
},300)
);

/* ================= INIT ================= */

const init=()=>update();

return { init };

})();

RecipeApp.init();
