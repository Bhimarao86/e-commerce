let form = document.getElementById("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  let firstName = document.getElementById("Fname").value.trim();
  let lastName = document.getElementById("Lname").value.trim();
  let password = document.getElementById("Password").value.trim();
  let confirmPassword = document.getElementById("Cpass").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();

  document.getElementById("fError").textContent = "";
  document.getElementById("lError").textContent = "";
  document.getElementById("passError").textContent = "";
  document.getElementById("confirmError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("numError").textContent = "";

  if (firstName.length < 3) {
    document.getElementById("fError").textContent = "Minimum 3 characters";
    isValid = false;
  }
  if (lastName.length < 3) {
    document.getElementById("lError").textContent = "Minimum 3 characters";
    isValid = false;
  }
  if (password.length < 3 || password.length > 10) {
    document.getElementById("passError").textContent = "Password 3-10 chars";
    isValid = false;
  }
  if (confirmPassword !== password) {
    document.getElementById("confirmError").textContent = "Passwords don't match";
    isValid = false;
  }
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById("numError").textContent = "Enter 10-digit number";
    isValid = false;
  }
  if (!/^[a-zA-Z0-9._%+]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/.test(email)) {
    document.getElementById("emailError").textContent = "Invalid email";
    isValid = false;
  }

  if (isValid) {
    let user = {
      firstName,
      lastName,
      password,
      email,
      phone
    };

    // store multiple users
    let users = JSON.parse(localStorage.getItem("signupData")) || [];
    users.push(user);
    localStorage.setItem("signupData", JSON.stringify(users));

    alert("Signup successful!");
    window.location.href = "index.html";
  }
});
