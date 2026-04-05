const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        window.location.href = "index.html";
    } else {
        alert("Usuario o contraseña incorrectos. Probá con admin@foodstore.com / 1234");
    }
});