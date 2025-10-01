function sommenombrespremier (n, limite) {
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i <= limite; i++) {
    if (n % i === 0 && n !== i) {
      return false;
    }
  }
  return true;
}


console.log(sommenombrespremier(7, Math.sqrt(7)));   // true
console.log(sommenombrespremier(9, Math.sqrt(9)));   // false
console.log(sommenombrespremier(13, Math.sqrt(13))); // true
