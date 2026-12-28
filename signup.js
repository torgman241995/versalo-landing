const form = document.querySelector('#signup');
const fields = [...form.querySelectorAll('input')];
const statusMessage = form.querySelector('[role=status]');
window.dataLayer = window.dataLayer || [];

function showError(field, message) {
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(field.id + 'Error').textContent = message;
}

form.addEventListener('input', event => {
  showError(event.target, '');
  statusMessage.textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  statusMessage.textContent = "";
  const [name, email] = fields;
  showError(name, name.value.trim() ? '' : 'Enter your name.');
  showError(email, email.validity.valid && /@[^@]+\.[^.]+$/.test(email.value)
    ? '' : 'Enter a valid email address, like you@example.com.');
  const invalid = form.querySelector('[aria-invalid=true]');
  if (invalid) {
    invalid.focus();
    return;
  }
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  form.reset();
  statusMessage.textContent = 'Success! Your demo signup is complete.';
});
form.querySelector('button').disabled = false;
