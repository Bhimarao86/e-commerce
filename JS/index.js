document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.getElementById("mail").value.trim();
  let password = document.getElementById("password").value.trim();

  document.getElementById("mailError").textContent = "";
  document.getElementById("passError").textContent = "";

  if (!email) {
    document.getElementById("mailError").textContent = "Email is required";
    return;
  }
  if (password.length < 3 || password.length > 10) {
    document.getElementById("passError").textContent = "Password 3-10 chars";
    return;
  }

  let users = JSON.parse(localStorage.getItem("signupData")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    alert("Login successful");
    window.location.href = "home.html";
  } else {
    alert("Invalid credentials");
  }
});
