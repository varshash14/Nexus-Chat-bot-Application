// document.getElementById('loginForm').addEventListener('submit', function (e) {
//   e.preventDefault();

//   const username = document.getElementById('username').value.trim();
//   const password = document.getElementById('password').value.trim();

//   // Get user data from localStorage
//   const storedUser = JSON.parse(localStorage.getItem('chatbotUser'));

//   if (storedUser && username === storedUser.username && password === storedUser.password) {
//     window.location.href = 'index.html'; // Redirect to chatbot page
//   } else {
//     document.getElementById('error-msg').textContent = 'Invalid username or password';
//   }
// });
document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  if (res.ok) {
    document.getElementById("error-msg").textContent = result.message;
    // redirect or proceed to chatbot/dashboard page
  } else {
    document.getElementById("error-msg").textContent = result.message;
  }
});
