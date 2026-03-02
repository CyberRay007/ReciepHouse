const container = document.getElementById("recipe-container");
const search = document.getElementById("search");
const region = document.getElementById("region");
const sort = document.getElementById("sort");

// Smart search function - searches across all recipe fields
function searchRecipe(recipe, searchTerm) {
  const term = searchTerm.toLowerCase();
  
  // Search in recipe name
  if (recipe.name.toLowerCase().includes(term)) return true;
  
  // Search in description
  if (recipe.description.toLowerCase().includes(term)) return true;
  
  // Search in nutrition info
  if (recipe.nutrition.toLowerCase().includes(term)) return true;
  
  // Search in region
  if (recipe.region.toLowerCase().includes(term)) return true;
  
  // Search in ingredients
  if (recipe.ingredients.some(ing => ing.toLowerCase().includes(term))) return true;
  
  // Search in steps
  if (recipe.steps.some(step => step.toLowerCase().includes(term))) return true;
  
  return false;
}

function displayRecipes() {
  const searchTerm = search.value.toLowerCase().trim();
  
  let filtered = recipes.filter(r => {
    // If search is empty, show all recipes
    if (searchTerm === "") {
      return region.value === "" || r.region === region.value;
    }
    
    // Use smart search function
    const matchesSearch = searchRecipe(r, searchTerm);
    const matchesRegion = region.value === "" || r.region === region.value;
    
    return matchesSearch && matchesRegion;
  });

  if (sort.value === "cal") {
    filtered.sort((a, b) => a.cal - b.cal);
  } else {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (filtered.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; font-size: 1.1rem; color: #666;">No recipes found. Try different search terms.</p>';
    return;
  }

  container.innerHTML = filtered.map(r => `
    <div class="card" onclick="goToRecipe('${r.name}')">
      <div class="card-image">
        <img src="${r.img}" alt="${r.name}">
      </div>
      <div class="card-content">
        <h3>${r.name}</h3>
        <p>${r.description}</p>
        <div class="card-meta">
          <span class="badge">🔥 ${r.cal} cal</span>
          <span class="badge">${r.region}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function goToRecipe(recipeName) {
  // Navigate to recipe detail page with animation
  window.location.href = `recipe-detail.html?recipe=${encodeURIComponent(recipeName)}`;
}

search.addEventListener("input", displayRecipes);
region.addEventListener("change", displayRecipes);
sort.addEventListener("change", displayRecipes);

displayRecipes();