const form = document.getElementById("loginForm");
const error = document.getElementById("errorMsg");

form.addEventListener("submit", function(e) {
  const email = form.email.value.trim();
  const pass = form.pass.value.trim();

  if (!email || !pass) {
    e.preventDefault(); // stop form submission
    error.style.display = "block"; // show error
  }
});