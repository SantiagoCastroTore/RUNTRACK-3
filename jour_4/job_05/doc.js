let button = document.getElementById("button");
let champ = document.querySelectorAll("input.input");
let emailMessageError = document.getElementById("email");
let names = document.getElementById("name");
let prenomMessage = document.getElementById("prenom");
let passwordMessage = document.getElementById("password");
let confipassword = document.getElementById("confipassword");

button.addEventListener("click", function () {
  champ.forEach(function (tab) {
    switch (tab.name) {
      case "email":
        const arroba = "@";
        if (tab.value.includes(arroba)) {
        } else if (tab.value.length == 0) {
          emailMessageError.innerHTML = "complete the field";
        } else {
          emailMessageError.innerHTML = "Ne contient pas @";
        }
        break;

      case "name":
        if (tab.value.length == 0) {
          names.innerHTML = "Complete the field";
        } else if (tab.value.length <= 2) {
          names.innerHTML = "The minimum par name is 3 character";
        }
        break;

      case "prenom":
        if (tab.value.length == 0) {
          prenomMessage.innerHTML = "Complete the field";
        } else if (tab.value.length <= 2) {
          prenomMessage.innerHTML = "The minimum par name is 3 character";
        }
        break;

      case "password":
        let regex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]/;
        if (tab.value.length == 0) {
          passwordMessage.innerHTML = "Complete the field";
        } else if (tab.value.length <= 8) {
          passwordMessage.innerHTML = "The minimum par name is 9 character";
        } else if (regex.test(tab.value)) {
        } else {
          passwordMessage.innerHTML = "There not the charact special";
        }

        break;

      case "confipassword":
        if (tab.value.length == 0) {
          confipassword.innerHTML = "Complete the field";
        } else if (tab.value.length <= 8) {
          confipassword.innerHTML = "The minimum par name is 9 character";
        } else if ("password" != "confipassword") {
          confipassword.innerHTML = "The password is not the same  ";
        }
      default:
    }
  });
});
