// =========================================================
// Issue #4: Dark mode toggle  [Easy]
// Card on the page: "Header: Dark mode button"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #themeBtn                                    the Dark mode button in the header
//   body                                         the page body (document.body)
//
// What to build:
//   1. Select #themeBtn.
//   2. On click, toggle the class "dark" on document.body.
//   3. If the body now has the class "dark", change the button text to "Light mode".
//      Otherwise change it to "Dark mode".
//
// Concepts: document.body, classList.toggle, classList.contains, textContent
// Bonus (optional): Remember the choice with localStorage so the page stays dark after a refresh.
// =========================================================

// Write your code below this line

const themeBtn = document.querySelector("#themeBtn");

function updateButtonText() {
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
}

// Bonus: apply the saved choice when the page loads
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateButtonText();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateButtonText();

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});