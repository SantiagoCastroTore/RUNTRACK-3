
    document.getElementById("button").addEventListener("click", () => {
  // Utiliza fetch para obtener el contenido del archivo texte
  fetch("expression.txt")
    .then(response => response.text()) // Convertir la respuesta en texto
    .then(data => {
      // Crear un paragraphe <p>
      const p = document.createElement("p");
      p.textContent = data; // Insertar el texto dentro del paragraphe

      // Añadir el paragraphe al corps de la page
      document.body.appendChild(p);
    })
});
