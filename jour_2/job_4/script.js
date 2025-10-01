// Créez un <textarea> dont l’id est “keylogger”.
// Chaque fois que l’utilisateur tape une lettre sur son clavier (a-z), celle-ci est ajoutée
// dans le textarea (même si le focus en cours n’est pas le textarea).
// Si le focus en cours est dans le textarea, la lettre doit être ajoutée deux fois.

// recuperaciond de los datos 
let btnClear = document.getElementById("btnClear");
let textarea = document.getElementById("textarea")
let consoleLog = document.getElementById("console-log");

//un funcion que permite recuperar las letras de cada cosa
function logMessage(message){
  let p = document.createElement("p");
  consoleLog.appendChild(p);
}
// asignamos una letra al momento de presionar 
textarea.addEventListener("keydown", (e)=> { 
  if (!e.repeat)
    textarea.value += e.key;
}
);
 // recuperar las diferentes indormaciones 
  btnClear.addEventListener("click", () => {
  consoleLog.innerHTML="";
  textarea.value=""; 

  }
);

  
