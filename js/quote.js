// =========================================================
// Issue #15: Quote of the day (API)  [Hard]
// Card on the page: "Quote of the Day"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #quoteBtn                                    the button
//   #quoteText                                   the quote
//   #quoteAuthor                                 the author
//   #quoteStatus                                 the loading or error message
//
// What to build:
//   1. When #quoteBtn is clicked, run an async function.
//   2. Show "Loading..." in #quoteStatus and disable the button.
//   3. Inside try: await fetch("https://dummyjson.com/quotes/random") and await
//      response.json(). The data looks like { quote, author }.
//   4. Show data.quote in #quoteText and data.author in #quoteAuthor. Clear #quoteStatus.
//   5. In catch: show "Could not load a quote. Try again." in #quoteStatus with the class
//      "error".
//   6. In finally: enable the button.
//
// Concepts: async / await, fetch, try / catch / finally, textContent
// Bonus (optional): Add a Copy button that copies the quote with navigator.clipboard.writeText().
// =========================================================

// Write your code below this line

const quoteBtn = document.querySelector("#quoteBtn");
const quoteText = document.querySelector("#quoteText");
const quoteAuthor = document.querySelector("#quoteAuthor");
const quoteStatus = document.querySelector("#quoteStatus");

// Bonus: Copy button, placed right after the quote button
const copyBtn = document.createElement("button");
copyBtn.type = "button";
copyBtn.textContent = "Copy";
copyBtn.className = quoteBtn.className;
copyBtn.disabled = true; // nothing to copy yet
quoteBtn.after(copyBtn);

async function loadQuote() {
  quoteStatus.textContent = "Loading...";
  quoteStatus.classList.remove("error");
  quoteBtn.disabled = true;

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();

    quoteText.textContent = data.quote;
    quoteAuthor.textContent = data.author;
    quoteStatus.textContent = "";
    copyBtn.disabled = false;
  } catch (error) {
    console.error(error);
    quoteStatus.textContent = "Could not load a quote. Try again.";
    quoteStatus.classList.add("error");
  } finally {
    quoteBtn.disabled = false;
  }
}

async function copyQuote() {
  try {
    await navigator.clipboard.writeText(
      `"${quoteText.textContent}" - ${quoteAuthor.textContent}`
    );
    quoteStatus.classList.remove("error");
    quoteStatus.textContent = "Copied!";
  } catch (error) {
    console.error(error);
    quoteStatus.textContent = "Could not copy the quote.";
    quoteStatus.classList.add("error");
  }
}

quoteBtn.addEventListener("click", loadQuote);
copyBtn.addEventListener("click", copyQuote);