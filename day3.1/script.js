const songName = document.getElementById("songName");
const addBtn = document.getElementById("addBtn");
const addList = document.getElementById("addList");
const delList = document.getElementById("delList");

addBtn.addEventListener("click", () => {
    const song = songName.value;

    if (song === ""){
        alert("Enter something!")
        return;
    }

    const li = createElement("li");
    li.textContent = song;

    addList.appendChild(li);

    list.append(li);
});
