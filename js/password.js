// =========================================================
// Issue #5: Show or hide password  [Easy]
// Card on the page: "Student Portal Login"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #password                                    the password input
//   #togglePassword                              the Show / Hide button
//
// What to build:
//   1. Select #password and #togglePassword.
//   2. On click, if the input type is "password", change it to "text" and set the button
//      text to "Hide".
//   3. Otherwise change the type back to "password" and set the button text to "Show".
//
// Concepts: reading and changing an attribute (input.type), if / else
// Bonus (optional): Show "Caps Lock is on" below the input when Caps Lock is on (look up event.getModifierState).
// =========================================================

// Write your code below this line
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");

toggleBtn.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "Show";
  }
});
