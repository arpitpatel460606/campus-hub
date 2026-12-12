// =========================================================
// Issue #7: Live clock with greeting  [Medium]
// Card on the page: "Live Clock"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #clockTime                                   the big time text
//   #clockDate                                   the date text
//   #greeting                                    the greeting text
//
// What to build:
//   1. Write a function updateClock().
//   2. Inside it, create const now = new Date().
//   3. Show now.toLocaleTimeString() in #clockTime and now.toDateString() in #clockDate.
//   4. Use now.getHours(): before 12 show "Good morning", before 17 show "Good afternoon",
//      otherwise "Good evening" in #greeting.
//   5. Call updateClock() once right away, then every 1000 ms with setInterval.
//
// Concepts: functions, new Date(), if / else if / else, setInterval
// Bonus (optional): Add the student's name to the greeting, for example "Good morning, Asha" (store the name in a variable).
// =========================================================

// Write your code below this line

const clockTime = document.querySelector("#clockTime");
const clockDate = document.querySelector("#clockDate");
const greeting = document.querySelector("#greeting");

const studentName = "Arpit";

function updateClock() {
  const now = new Date();
  const hour = now.getHours();

  clockTime.textContent = now.toLocaleTimeString();
  clockDate.textContent = now.toDateString();

  let message;
  if (hour < 12) {
    message = "Good morning";
  } else if (hour < 17) {
    message = "Good afternoon";
  } else {
    message = "Good evening";
  }

  greeting.textContent = `${message}, ${studentName}`;
}

updateClock();
setInterval(updateClock, 1000);