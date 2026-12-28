const form = document.querySelector('#signup');
const nameField = form.elements.namedItem('name');
const emailField = form.elements.namedItem('email');
const statusMessage = form.querySelector('[role=status]');
const controls = /\p{Cc}/u;
window.dataLayer = window.dataLayer || [];

function showError(field, message) {
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(field.id + 'Error').textContent = message;
}

function nameError(raw) {
  if (!raw.trim()) return 'Enter your name.';
  if (controls.test(raw)) return 'Remove control characters from your name.';
  if (Array.from(raw.trim()).length > 100) return 'Use 100 characters or fewer.';
  return '';
}

function emailError(field) {
  const invalid = 'Enter a valid email address, like you@example.com.';
  if (controls.test(field.value)) return invalid;
  field.value = field.value.trim();
  if (!field.value) return 'Enter your email address.';
  if (field.value.length > 254) return 'Use 254 characters or fewer.';
  if (!field.validity.valid) return invalid;

  // HTML email validation allows single-label domains and empty local segments.
  const [local, domain] = field.value.split('@');
  if (local.length > 64 || local.split('.').includes('') ||
      !domain.includes('.') || !/[a-z]/i.test(domain.split('.').pop())) return invalid;
  return '';
}

// A reset leaves the form locked until the next edit, including held Enter.
let submitted = false;
form.addEventListener('input', event => {
  submitted = false;
  showError(event.target, '');
  statusMessage.textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (submitted) return;
  showError(nameField, nameError(nameField.value));
  showError(emailField, emailError(emailField));
  const invalid = form.querySelector('[aria-invalid=true]');
  if (invalid) {
    invalid.focus();
    return;
  }

  submitted = true;
  form.reset();
  statusMessage.textContent = 'Success! Your demo signup is complete.';
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
});
form.querySelector('button').disabled = false;
