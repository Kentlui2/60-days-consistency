const { createElement } = require("react");

const inputTask = document.getElementById("inputTask");
const saveBtn = document.getElementById("saveBtn");
const taskList = document.getElementById("taskList");
const doneList = document.getElementById("doneList");

function addTask(inputTask) {
    const li = document.createElement("li");
    li.textContent = inputTask.value;

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";

    li.addEventListener("click", () => {
        doneList.appendChild(li);
    });

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
}

function deleteTask() {

}

function clearInput() {
    
}