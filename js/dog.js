// =========================================================
// Issue #16: Random dog photo (API)  [Hard]
// Card on the page: "Stress Buster: Dog Photos"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #dogBtn                                      the button
//   #dogImg                                      the image
//   #dogStatus                                   the loading or error message
//
// What to build:
//   1. When #dogBtn is clicked, run an async function.
//   2. Show "Loading..." in #dogStatus and disable the button.
//   3. Inside try: await fetch("https://dog.ceo/api/breeds/image/random") and await
//      response.json(). The image link is data.message.
//   4. Set #dogImg src to data.message and alt to "A random dog". Clear #dogStatus.
//   5. In catch: show "Could not load a dog. Try again." in #dogStatus with the class
//      "error".
//   6. In finally: enable the button.
//
// Concepts: async / await, fetch, img.src, try / catch / finally
// Bonus (optional): Show the breed name. It is inside the image link, for example .../breeds/labrador/...
// =========================================================

// Write your code below this line

const dogBtn = document.querySelector("#dogBtn");
const dogImg = document.querySelector("#dogImg");
const dogStatus = document.querySelector("#dogStatus");

// ".../breeds/hound-afghan/photo.jpg" becomes "afghan hound"
function getBreedName(url) {
  const folder = url.split("/breeds/")[1].split("/")[0];
  return folder.split("-").reverse().join(" ");
}

async function loadDog() {
  dogStatus.textContent = "Loading...";
  dogStatus.classList.remove("error");
  dogBtn.disabled = true;

  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();

    dogImg.src = data.message;
    dogImg.alt = "A random dog";
    dogStatus.textContent = `Breed: ${getBreedName(data.message)}`;
  } catch (error) {
    console.error(error);
    dogStatus.textContent = "Could not load a dog. Try again.";
    dogStatus.classList.add("error");
  } finally {
    dogBtn.disabled = false;
  }
}

dogBtn.addEventListener("click", loadDog);