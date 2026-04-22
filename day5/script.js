const saveBtn = document.getElementById("saveBtn");
const list = document.getElementById("taskList");
const input = document.getElementById("inputTask");
const doneList = document.getElementById("doneList");

function addTask(input) {
    const li = document.createElement("li");
    li.textContent = input;

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";

    li.addEventListener("click", () => {
        markAsDone(li);
        doneList.appendChild(li);
    });

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteTask(li);
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}

function deleteTask(li) {
    li.remove();
}

function clearInput(input) {
    input.value = "";
}

function isInvalidInput(input) {
    return input !== "";
}

function markAsDone(li) {
    li.style.textDecoration = "line-through";
}

saveBtn.addEventListener("click", () => {
    const task = input.value;
    
    if (!isInvalidInput(task)) {
        alert("ENTER SOMETHING MA NIGGA")
        return;
    }

    clearInput(input);
    addTask(task);
});

