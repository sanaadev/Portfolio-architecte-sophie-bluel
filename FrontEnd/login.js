const urlApi = "http://localhost:5678/api/";
const loginForm = document.querySelector(".login-form");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const errorMessage = document.querySelector(".error-message");

// Log in when the form is submitted
function setupLoginForm() {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loginUser();
  });
}

// Send the email and password to the API, then store the token and go to the home page
async function loginUser() {
  const email = inputEmail.value;
  const password = inputPassword.value;
  try {
    const response = await fetch(urlApi + "users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password }),
    });
    const data = await response.json();
    if (response.ok) {
      sessionStorage.setItem("token", data.token);
      window.location.href = "index.html";
    } else {
      errorMessage.textContent =
        "Erreur dans l'identifiant ou le mot de passe.";
    }
  } catch (error) {
    errorMessage.textContent =
      "Impossible de contacter le serveur, veuillez recommencer.";
  }
}

// App start
setupLoginForm();
