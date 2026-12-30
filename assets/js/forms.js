for (const form of document.querySelectorAll('form[data-preview]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = form.dataset.preview;
  });
}
for (const field of document.querySelectorAll('.write-me textarea')) {
  field.addEventListener('input', () => {
    field.setCustomValidity(field.value.trim() ? '' : 'Please write a message.');
  });
}
