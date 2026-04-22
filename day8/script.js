const inputTask = document.getElementById("inputTask");
const saveBtn = document.getElementById("saveBtn");
const taskList = document.getElementById("taskList");
const completedTaskList = document.getElementById("completedTaskList");

function addTask() {
    const taskText = inputTask.value.trim();

    const li = document.createElement("li");
    li.textContent = taskText;

    taskList.appendChild(li);
    
    li.addEventListener("click", () => {
        if (li.classList.contains("done")) return;
        li.classList.add("done");
        markAsDone(li);
        
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";

    delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        deleteTask(li);
    });

    li.appendChild(delBtn);
}

function markAsDone(li) {
    li.style.textDecoration = "line-through";
    completedTaskList.appendChild(li);
}

function deleteTask(li) {
    li.remove();
}

function isInvalidInput(text) {
    return text.trim() !== "";
}

function clearInput(inputEl) {
    inputEl.value = "";
}

saveBtn.addEventListener("click", () => {
    const task = inputTask.value.trim();

    if (!isInvalidInput(task)) {
        alert("INVALID INPUT!!!!!!")
        return;
    }
    clearInput(inputTask);
    addTask(task);
});

