let button = document.getElementById("button");
const tbody = document.querySelector("table tbody");

fetch("users.php")
  .then((response) => response.json())
  .then((data) => {
    button.addEventListener("click", function () {
      tbody.innerHTML = "";

      data.forEach((user) => {
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${user.nom}</td>
          <td>${user.prenom}</td>
          <td>${user.email}</td>
        `;
          

        // Hacemos el opechild para agregar informacion detro de mi tbody , con mi ROW que es el TR u contienen las informaciones de USER
        tbody.appendChild(row);
      });
    });
  });
