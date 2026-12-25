// Asks before a delete, and copies the feedback link. No page text depends on this file.
document.addEventListener('submit', function (event) {
  var message = event.target.getAttribute('data-confirm');
  if (message && !window.confirm(message)) {
    event.preventDefault();
  }
});
document.addEventListener('click', function (event) {
  var button = event.target.closest('[data-copy]');
  if (!button) return;
  var text = button.getAttribute('data-copy');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = 'Copied';
    });
  }
});
