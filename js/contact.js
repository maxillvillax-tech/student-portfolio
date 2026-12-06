// ===== CONTACT FORM VALIDATION =====
// Checks: no field is empty, the email looks valid, and the phone number has digits only.

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading
  clearErrors();

  const values = {
    fullName: contactForm.fullName.value.trim(),
    email: contactForm.email.value.trim(),
    phone: contactForm.phone.value.trim(),
    message: contactForm.message.value.trim()
  };

  let hasErrors = false;

  if (!values.fullName) {
    setError('fullName', 'Please enter your name.');
    hasErrors = true;
  }

  if (!values.email) {
    setError('email', 'Please enter your email address.');
    hasErrors = true;
  } else if (!isValidEmail(values.email)) {
    setError('email', 'Please enter a valid email address, e.g. name@example.com.');
    hasErrors = true;
  }

  if (!values.phone) {
    setError('phone', 'Please enter your phone number.');
    hasErrors = true;
  } else if (!/^\d+$/.test(values.phone)) {
    setError('phone', 'Phone number must contain digits only (no spaces, + or -).');
    hasErrors = true;
  }

  if (!values.message) {
    setError('message', 'Please enter a message.');
    hasErrors = true;
  }

  if (hasErrors) {
    formStatus.textContent = 'Please correct the highlighted fields.';
    formStatus.className = 'form-status error';
    contactForm.querySelector('[aria-invalid="true"]').focus(); // jump to the first problem
    return;
  }

  formStatus.textContent = `Thank you, ${values.fullName}! Your message has been checked and is ready to send.`;
  formStatus.className = 'form-status success';
  contactForm.reset();
});

// Show an error message under a field and mark the field as invalid
function setError(fieldName, message) {
  const field = contactForm.elements[fieldName];
  const errorElement = contactForm.querySelector(`[data-error-for="${fieldName}"]`);
  errorElement.textContent = message;
  field.setAttribute('aria-invalid', 'true');
}

function clearErrors() {
  contactForm.querySelectorAll('.error-message').forEach((element) => {
    element.textContent = '';
  });
  contactForm.querySelectorAll('[aria-invalid]').forEach((field) => {
    field.removeAttribute('aria-invalid');
  });
  formStatus.textContent = '';
  formStatus.className = 'form-status';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
