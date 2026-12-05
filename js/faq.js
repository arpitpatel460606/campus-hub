// =========================================================
// Issue #10: FAQ accordion  [Medium]
// Card on the page: "Admissions FAQ"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   .faq-item                                    each question and answer block (3 of them)
//   .faq-question                                the button inside each block
//
// What to build:
//   1. Select all .faq-item elements with querySelectorAll.
//   2. Loop through them with forEach.
//   3. For each item, find its .faq-question button (item.querySelector) and add a click
//      listener.
//   4. On click, toggle the class "open" on that item. The CSS already shows the answer
//      when "open" is present.
//
// Concepts: querySelectorAll, forEach, element.querySelector, classList.toggle
// Bonus (optional): When one question opens, close all the others (only one open at a time).
// =========================================================

// Write your code below this line

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});