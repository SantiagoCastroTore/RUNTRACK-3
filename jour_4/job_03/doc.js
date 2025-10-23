// Explication générale :
// Ce code permet de filtrer une liste de Pokémon selon trois critères :
// ID, nom et type. Les données sont chargées depuis "pokemon.json".
// Quand l'utilisateur clique sur le bouton "filtrer", le script lit les valeurs
// entrées dans les champs, applique les filtres et affiche les résultats dans la page.

let listPokemons; // Variable qui contiendra la liste complète des Pokémon
let button = document.getElementById("filtrer"); // Récupère le bouton "filtrer"

fetch("pokemon.json")
  .then((data) => data.json()) // Convertit le fichier JSON en objet JavaScript
  .then((data2) => { 
    listPokemons = data2; // Stocke la liste des Pokémon
  });

button.addEventListener("click", function (e) {
  let listPokemonsFilter = listPokemons; // Copie de la liste pour appliquer les filtres
  let id = document.getElementById("id").value; // Récupère la valeur de l'ID
  let name = document.getElementById("nom").value; // Récupère le nom
  let type = document.getElementById("type").value; // Récupère le type

  // Filtrage par ID
  if (id != "") {
    listPokemonsFilter = listPokemonsFilter.filter(
      (pokemon) => pokemon.id == id
    );
  }

  // Filtrage par nom
  if (name != "") {
    listPokemonsFilter = listPokemonsFilter.filter(
      (pokemon) =>
        pokemon.name.english == name ||
        pokemon.name.japanese == name ||
        pokemon.name.chinese == name ||
        pokemon.name.french == name
    );
  }

  // Filtrage par type
  if (type != "Tous les types") {
    listPokemonsFilter = listPokemonsFilter.filter((pokemon) =>
      callback(pokemon, type)
    );
  }

  // Affichage des résultats
  let resultat = document.getElementById("resultat"); // Conteneur HTML pour les résultats
  resultat.innerHTML = ""; // Vide les anciens résultats

  listPokemonsFilter.forEach((pokemon) => {
    let div = document.createElement("div");
    div.innerHTML = `
      <h3>${pokemon.name.english}</h3>
      <p>ID: ${pokemon.id}</p>
      <p>Type: ${pokemon.type.join(", ")}</p>
    `;
    resultat.appendChild(div); // Ajoute le Pokémon filtré à la page
  });
});

// Fonction qui vérifie si le Pokémon correspond au type choisi
function callback(pokemon, type) {
  if (pokemon.type[0] == type || pokemon.type[1] == type) {
    return true;
  } else {
    return false;
  }
}
