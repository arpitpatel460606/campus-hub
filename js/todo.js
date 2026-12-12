// =========================================================
// Issue #9: Hostel grocery list  [Medium]
// Card on the page: "Hostel Grocery List"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #todoForm                                    the form
//   #todoInput                                   the text box
//   #todoList                                    the empty list (ul)
//   #todoError                                   the error message
//   #todoCount                                   the number of items left
//
// What to build:
//   1. Listen for the "submit" event on #todoForm and call event.preventDefault() so the
//      page does not reload.
//   2. Read the text with #todoInput.value.trim(). If it is empty, show "Please type an
//      item" in #todoError and stop.
//   3. Otherwise clear the error and create an <li>. Inside it, create a <span> with the
//      item text and a <button> with the text "Delete". Append them to the li, and the li
//      to #todoList.
//   4. Clicking the span toggles the class "done" on the li. Clicking Delete removes the
//      li.
//   5. Clear the input after adding.
//   6. After every add, toggle or delete, update #todoCount with the number of items that
//      are NOT done.
//
// Concepts: submit event, preventDefault, createElement, appendChild, remove(), classList.toggle, querySelectorAll
// Bonus (optional): Save the list in localStorage so it survives a refresh.
// =========================================================

// Write your code below this line

const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const todoError = document.querySelector("#todoError");
const todoCount = document.querySelector("#todoCount");

const STORAGE_KEY = "groceryList";

function updateCount() {
  todoCount.textContent = todoList.querySelectorAll("li:not(.done)").length;
}

function saveList() {
  const items = [...todoList.querySelectorAll("li")].map((li) => ({
    text: li.querySelector("span").textContent,
    done: li.classList.contains("done"),
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function addItem(text, done = false) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteBtn = document.createElement("button");

  span.textContent = text;
  deleteBtn.textContent = "Delete";
  deleteBtn.type = "button";
  li.classList.toggle("done", done);

  span.addEventListener("click", () => {
    li.classList.toggle("done");
    updateCount();
    saveList();
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateCount();
    saveList();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();

  if (text === "") {
    todoError.textContent = "Please type an item";
    return;
  }

  todoError.textContent = "";
  addItem(text);
  todoInput.value = "";
  updateCount();
  saveList();
});

// Bonus: load the saved list when the page opens
const savedItems = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
savedItems.forEach((item) => addItem(item.text, item.done));
updateCount();