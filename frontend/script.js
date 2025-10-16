const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

// REGISTER
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    try {
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        message.textContent = data.message
            ? `${data.message} at ${new Date(data.createdAt).toLocaleString()}`
            : data.error;
    } catch (err) {
        message.textContent = 'Error connecting to server';
        console.error(err);
    }
});

// LOGIN
// frontend/script.js, login section
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        // ✅ Only display message
        message.textContent = data.message || data.error;
    } catch (err) {
        message.textContent = 'Error connecting to server';
        console.error(err);
    }
});

