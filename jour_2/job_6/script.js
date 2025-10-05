const konamiCode = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
]; // Arrow keys and B, A
takenCode = [];

document.addEventListener("keydown", function (e) {
  takenCode.push(e.key);

  let i = 0;
    while (i < takenCode.length) {
      if (takenCode[i] !== konamiCode[i]) {
        takenCode = [];
        return
      }
      i++;
  };
  console.log(takenCode )
  if (konamiCode.length === takenCode.length) {
    document.body.style.backgroundColor = "#0062ff"
  }

});