/* JavaScript */
function handleError(error) {
  console.error('An error occurred:', error);
  alert('Something went wrong! Please try again later.');
}

function fetchData(url, options = {}) {
  return fetch(url, options)
    .then(response => {
      if (!response.ok) {
        return response.json().then(err => { throw err; });
      }
      return response.json();
    })
    .catch(handleError);
}

function init() {
  document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', () => {
      alert('Button clicked!');
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
