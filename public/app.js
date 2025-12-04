// public/app.js
const form  = document.getElementById('userForm');
const msg   = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';

  const body = {
    email:      form.email.value.trim(),
    customerId: form.customerId.value.trim(),
    password:   form.password.value
  };

  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Onbekende fout');
    msg.className = 'success';
    msg.textContent = '✅ Gebruiker succesvol aangemaakt!';
    form.reset();
  } catch (err) {
    msg.className = 'error';
    msg.textContent = '❌ ' + err.message;
  }
});
