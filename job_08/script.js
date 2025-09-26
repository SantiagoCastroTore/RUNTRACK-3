function sommenombrespremiert (n, limite) {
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


console.log(esPrimo(7, Math.sqrt(7)));   // true
console.log(esPrimo(9, Math.sqrt(9)));   // false
console.log(esPrimo(13, Math.sqrt(13))); // true
