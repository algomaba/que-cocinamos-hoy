const MAX_ING = 7;

const recipes = [
  {
    name: "Tortilla francesa con queso",
    needs: ["huevo", "queso"],
    extra: "Puedes añadir jamón, cebolla o hierbas."
  },
  {
    name: "Ensalada rápida",
    needs: ["lechuga", "tomate", "aceite"],
    extra: "Si tienes atún, maíz o queso, mejor aún."
  },
  {
    name: "Pasta con salsa de tomate",
    needs: ["pasta", "tomate"],
    extra: "Con ajo, cebolla o queso rallado queda redondo."
  },
  {
    name: "Revuelto de verduras",
    needs: ["huevo", "verduras"],
    extra: "Cualquier mezcla de verduras salteadas sirve."
  },
  {
    name: "Sándwich mixto",
    needs: ["pan", "queso", "jamón"],
    extra: "Puedes tostarlo en sartén o sandwichera."
  }
];

const inputsContainer = document.getElementById("inputs");
const chipsContainer = document.getElementById("chips");
const resultsContainer = document.getElementById("results");
const addBtn = document.getElementById("add");
const suggestBtn = document.getElementById("suggest");

let ingredients = [""];
renderInputs();

addBtn.addEventListener("click", () => {
  if (ingredients.length >= MAX_ING) return;
  ingredients.push("");
  renderInputs();
});

suggestBtn.addEventListener("click", () => {
  const clean = ingredients
    .map(i => i.trim().toLowerCase())
    .filter(i => i.length > 0);

  renderChips(clean);

  if (clean.length === 0) {
    resultsContainer.textContent = "Añade al menos 1 ingrediente.";
    return;
  }

  const matches = recipes
    .map(r => {
      const needed = r.needs;
      const found = needed.filter(n => clean.includes(n));
      const score = found.length / needed.length;
      return { ...r, score, found };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score);

  if (matches.length === 0) {
    resultsContainer.textContent =
      "No encontramos platos con esos ingredientes. Prueba a simplificar (ej: 'huevo', 'queso', 'tomate').";
    return;
  }

  resultsContainer.innerHTML = "";
  matches.forEach(r => {
    const div = document.createElement("div");
    div.className = "recipe";
    div.innerHTML = `
      <h3>${r.name}</h3>
      <p class="muted">Coincidencias: ${r.found.join(", ")}</p>
      <p>${r.extra}</p>
    `;
    resultsContainer.appendChild(div);
  });
});

function renderInputs() {
  inputsContainer.innerHTML = "";
  ingredients.forEach((value, index) => {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = `Ingrediente ${index + 1}`;
    input.value = value;
    input.addEventListener("input", e => {
      ingredients[index] = e.target.value;
    });
    inputsContainer.appendChild(input);
  });
  addBtn.disabled = ingredients.length >= MAX_ING;
}

function renderChips(list) {
  chipsContainer.innerHTML = "";
  if (list.length === 0) {
    chipsContainer.textContent = "Sin ingredientes aún.";
    return;
  }
  list.forEach(i => {
    const span = document.createElement("span");
    span.className = "pill";
    span.textContent = i;
    chipsContainer.appendChild(span);
  });
}
