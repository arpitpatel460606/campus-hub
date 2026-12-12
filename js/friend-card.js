// =========================================================
// Issue #2: Add Friend card  [Easy]
// Card on the page: "People You May Know"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #friendBtn                                   the Add Friend button
//   #friendStatus                                the status text that says Stranger
//
// What to build:
//   1. Select #friendBtn and #friendStatus.
//   2. Create a variable isFriend = false.
//   3. On click, flip isFriend.
//   4. If they are friends: status text "Friends" with the class "friends", button text
//      "Remove Friend" with the class "added".
//   5. If not: status text "Stranger" (remove "friends"), button text "Add Friend" (remove
//      "added").
//
// Concepts: click events, a true/false variable, textContent, classList.toggle or add/remove, the ternary operator
// Bonus (optional): Show a small message "Friend request sent!" in the status for 2 seconds (setTimeout) before it changes to "Friends".
// =========================================================

// Write your code below this line

const friendBtn = document.querySelector("#friendBtn");
const friendStatus = document.querySelector("#friendStatus");

let isFriend = false;
let timerId;

friendBtn.addEventListener("click", () => {
  isFriend = !isFriend;
  clearTimeout(timerId); // cancels a pending "Friends" update

  friendBtn.textContent = isFriend ? "Remove Friend" : "Add Friend";
  friendBtn.classList.toggle("added", isFriend);
  friendStatus.classList.remove("friends");

  if (isFriend) {
    friendStatus.textContent = "Friend request sent!";

    timerId = setTimeout(() => {
      friendStatus.textContent = "Friends";
      friendStatus.classList.add("friends");
    }, 2000);
  } else {
    friendStatus.textContent = "Stranger";
  }
});