// =========================================================
// Issue #3: Like counter  [Easy]
// Card on the page: "Campus Fest Poster"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #likeBtn                                     the Like button
//   #likeCount                                   the number of likes
//
// What to build:
//   1. Select #likeBtn and #likeCount. Create let likes = 0 and let liked = false.
//   2. On click, if the post is NOT liked yet: add 1 to likes, add the class "liked" to
//      the button and change its text to "\u2665 Liked".
//   3. If it IS already liked: subtract 1, remove the class "liked" and change the text
//      back to "\u2661 Like".
//   4. Flip liked and show the new number in #likeCount.
//
// Concepts: numbers in variables, if / else, textContent, classList
// Bonus (optional): Double clicking the poster (.poster) should also like it, like Instagram.
// =========================================================

// Write your code below this line

const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

let likes = 0;
let liked = false;

likeBtn.addEventListener("click", function () {
  if (!liked) {
    likes++;
    likeBtn.classList.add("liked");
    likeBtn.textContent = "\u2665 Liked";
  } else {
    likes--;
    likeBtn.classList.remove("liked");
    likeBtn.textContent = "\u2661 Like";
  }

  liked = !liked;
  likeCount.textContent = likes;
});