// document.getElementById("registerForm").addEventListener("submit", function(event) {
//   event.preventDefault();

//   const fullName = document.getElementById("fullname").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const gender = document.getElementById("gender").value;
//   const address = document.getElementById("address").value.trim();
//   const password = document.getElementById("password").value;
//   const confirmPassword = document.getElementById("confirmPassword").value;
//   const message = document.getElementById("message");

//   // Validations
//   if (password !== confirmPassword) {
//     message.style.color = "red";
//     message.textContent = "Passwords do not match!";
//     return;
//   }

//   if (password.length < 6) {
//     message.style.color = "red";
//     message.textContent = "Password must be at least 6 characters!";
//     return;
//   }

//   if (!/^[0-9]{10}$/.test(phone)) {
//     message.style.color = "red";
//     message.textContent = "Please enter a valid 10-digit phone number!";
//     return;
//   }

//   // Success
//   message.style.color = "green";
//   message.innerHTML = `Thank you, <b>${fullName}</b>!<br>You have successfully registered.`;

//   // Optional: Send data to backend or store in localStorage here
//   window.location.href = 'login.html';
// });
document.getElementById("registerForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    fullname: document.getElementById("fullname").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    gender: document.getElementById("gender").value,
    address: document.getElementById("address").value,
    password: document.getElementById("password").value
  };

  const confirmPassword = document.getElementById("confirmPassword").value;

  if (data.password !== confirmPassword) {
    document.getElementById("message").textContent = "Passwords do not match!";
    return;
  }

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  document.getElementById("message").textContent = result.message;
});
