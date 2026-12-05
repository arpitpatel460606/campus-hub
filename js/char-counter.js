// =========================================================
// Issue #6: Feedback character counter  [Easy]
// Card on the page: "Course Feedback"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #feedback                                    the textarea (max 150 characters)
//   #charCount                                   the number before / 150
//   #card-feedback .counter                      the counter paragraph (use querySelector)
//
// What to build:
//   1. Select #feedback, #charCount and the counter paragraph.
//   2. Listen for the "input" event on #feedback (it fires on every key press).
//   3. Show the number of characters typed in #charCount (use .value.length).
//   4. If 130 or more characters are typed, add the class "limit" to the counter
//      paragraph. Otherwise remove it.
//
// Concepts: the input event, value.length, classList.add / remove
// Bonus (optional): Show how many characters are LEFT instead, for example "20 characters left".
// =========================================================

// Write your code below this line

const feedback = document.querySelector("#feedback");
const charCount = document.querySelector("#charCount");
const counter = document.querySelector("#card-feedback .counter");

feedback.addEventListener("input", function () {
    charCount.textContent = feedback.value.length;

    if (feedback.value.length >= 130) {
        counter.classList.add("limit");
    } else {
        counter.classList.remove("limit");
    }
});