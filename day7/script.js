const saveBtn = document.getElementById("saveBtn");
const list = document.getElementById("taskList");
const input = document.getElementById("inputTask");
const doneList = document.getElementById("doneList");
const completedTask = document.getElementById("completedCount")
const ongoingTask = document.getElementById("ongoingTaskCount")
let completedCount = 0;
let ongoingtaskCount = 0;

function addTask(input) {
    const li = document.createElement("li");
    li.textContent = input;

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";

    li.addEventListener("click", () => {
        markAsDone(li);
        doneList.appendChild(li);
        
        CompletedtaskCounter(completedTask);
        ongoingtaskCount--;
        ongoingTask.textContent = ongoingtaskCount;
    });

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteTask(li);

        ongoingtaskCount--;
        ongoingTask.textContent = ongoingtaskCount;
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

function CompletedtaskCounter(completedTask) {
    completedCount++;
    completedTask.textContent = completedCount;
}

function OngoingtaskCounter(ongoingTask) {
    ongoingtaskCount++;
    ongoingTask.textContent = ongoingtaskCount;
}

saveBtn.addEventListener("click", () => {
    const task = input.value;
    
    if (!isInvalidInput(task)) {
        alert("ENTER SOMETHING MA NIGGA")
        return;
    }
    OngoingtaskCounter(ongoingTask);
    clearInput(input);
    addTask(task);
});

