const themeBtn = document.getElementById("themeBtn");
const bioBtn = document.getElementById("bioBtn")
const bio = document.getElementById("bio");
const nameBtn = document.getElementById("nameBtn")
const name = document.getElementById("name");

let darkMode = false;

themeBtn.addEventListener("click",() => {
    document.body.classList.toggle("dark");
    darkMode = !darkMode;
});

bioBtn.addEventListener("click", () => {
    const newBio = prompt("Enter a new bio:");

    if (newBio) {
        bio.textContent = newBio;
    }
});

nameBtn.addEventListener("click", () => {
    const newName = prompt("Enter a new name: ");

    if (newName) {
        name.textContent = newName;
    }
});