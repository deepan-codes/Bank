'use strict';
const correctName = 'ds';
const correctPassword = 1111;
const userNameIn = document.querySelector('.user');
const userPassIn = document.querySelector('.pass');
const error = document.querySelector('.error');
const form = document.querySelector('.log-form');
console.log(form);
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const currentName = userNameIn.value;
  const currentPass = userPassIn.value;
  if (currentName === correctName && correctPassword === Number(currentPass)) {
    window.location.href = 'main.html';
  } else {
    error.textContent = 'WRONG Invalid User or Password';
  }
});
