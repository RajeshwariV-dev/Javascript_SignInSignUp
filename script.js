// SHOW / HIDE PASSWORD
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// SIGNUP VALIDATION
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;

    // NAME
    if (name === "") {
      document.getElementById("nameError").innerText = "Name required";
      valid = false;
    } else {
      document.getElementById("nameError").innerText = "";
    }

    // EMAIL
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      document.getElementById("emailError").innerText = "Invalid email";
      valid = false;
    } else {
      document.getElementById("emailError").innerText = "";
    }

    // PHONE
    if (!/^\d{10}$/.test(phone)) {
      document.getElementById("phoneError").innerText = "10 digit required";
      valid = false;
    } else {
      document.getElementById("phoneError").innerText = "";
    }

    // CITY
    if (!/^[A-Za-z ]+$/.test(city)) {
      document.getElementById("cityError").innerText = "Only alphabets";
      valid = false;
    } else {
      document.getElementById("cityError").innerText = "";
    }

    // PASSWORD
    if (password.length < 8 || !/\d/.test(password)) {
      document.getElementById("passwordError").innerText = "Min 8 chars + number";
      valid = false;
    } else {
      document.getElementById("passwordError").innerText = "";
    }

    // CONFIRM
    if (password !== confirm) {
      document.getElementById("confirmError").innerText = "Passwords do not match";
      valid = false;
    } else {
      document.getElementById("confirmError").innerText = "";
    }

    if (valid) {
      // SAVE USER
      const user = { email, password };
      localStorage.setItem("user", JSON.stringify(user));

      alert("Signup successful!");
      window.location.href = "SignIn.html";
    }
  });
}

// SIGNIN
const signinForm = document.getElementById("signinForm");

if (signinForm) {
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please signup first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Login successful!");
      window.location.href = "travelapp.html"; // your landing page
    } else {
      alert("Invalid credentials");
    }
  });
}