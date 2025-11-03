let newElement = null; 

function showside() {
  if (!newEleme
  nt) {
    
    newElement = document.createElement("p");
    newElement.innerText = "“L'important n'est pas la chute, mais l'atterrissage.”";
    document.body.appendChild(newElement);
  } else {
    
    newElement.remove();
    newElement = null;
  }
}


///Créez une balise <button> ayant comme id “button”.
//Lorsque l’on clique dessus, un <article> contenant le texte suivant est ajouté au contenu
//de la page : “L'important n'est pas la chute, mais l'atterrissage.”
//Si on clique à nouveau sur ce bouton, l’article disparaît.
//L’apparition / Disparition doivent être gérées dans une fonction nommée “showhide()”.