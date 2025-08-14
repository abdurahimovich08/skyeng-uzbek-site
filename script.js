// script.js
//
// This file is intentionally minimal.  In the context of a static GitHub Pages
// deployment we don't process user data server‑side.  You could extend this
// script to submit the form via AJAX to a backend or display a success
// message after submission.  For the purposes of this exercise we simply
// prevent the default submission and provide instant visual feedback.

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.cta form');
  if (form) {
    form.addEventListener('submit', (evt) => {
      evt.preventDefault();
      // Display a simple thank‑you alert in Uzbek
      alert('Arizangiz muvaffaqiyatli yuborildi! Biz tez orada bog‘lanamiz.');
      form.reset();
    });
  }
});