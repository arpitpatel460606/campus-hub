// =========================================================
// Issue #8: Countdown to Tech Fest  [Medium]
// Card on the page: "Countdown to Tech Fest"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #days, #hours, #minutes, #seconds            the four numbers
//   #countdownMsg                                the message below
//
// What to build:
//   1. Create const festDate = new Date("2027-02-14T09:00:00").
//   2. Write a function updateCountdown(). Inside, find the time left in milliseconds:
//      festDate - new Date().
//   3. Convert it: days = Math.floor(diff / (1000 * 60 * 60 * 24)), hours =
//      Math.floor(diff / (1000 * 60 * 60)) % 24, minutes = Math.floor(diff / (1000 * 60))
//      % 60, seconds = Math.floor(diff / 1000) % 60.
//   4. Show each number with 2 digits, for example 05 (use String(n).padStart(2, "0")).
//   5. Call it once, then every second with setInterval.
//   6. When the time left is 0 or less: show 00 everywhere, change #countdownMsg to "Tech
//      Fest has started!" and stop the interval with clearInterval.
//
// Concepts: Date maths, Math.floor, the % operator, setInterval and clearInterval
// Bonus (optional): Change the date to 1 minute from now to test that the "started" message works.
// =========================================================

// Write your code below this line

const daysEl = document.querySelector("#days");
const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const countdownMsg = document.querySelector("#countdownMsg");

const festDate = new Date("2027-02-14T09:00:00");
let timerId;

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateCountdown() {
  const diff = festDate - new Date();

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    countdownMsg.textContent = "Tech Fest has started!";
    clearInterval(timerId);
    return;
  }

  daysEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
  hoursEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60)) % 24);
  minutesEl.textContent = pad(Math.floor(diff / (1000 * 60)) % 60);
  secondsEl.textContent = pad(Math.floor(diff / 1000) % 60);
}

timerId = setInterval(updateCountdown, 1000);
updateCountdown();