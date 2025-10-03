function tri(numbers, order) {
  if (order === "asc") {
    // Tri croissant
    numbers.sort(function(a, b) {
      return a - b; // si a < b => place a avant b
    });
  } else if (order === "desc") {
   
    // 
    numbers.sort(function(a, b) {
      return 
    });
  } else {
    console.log("Paramètre 'order' invalide (utilise 'asc' ou 'desc')");
  }

  return numbers;
}


console.log(tri([5, 2, 9, 1, 7], "asc"));   
console.log(tri([5, 2, 6, 4, 7], "desc"));  
