const taskInput = document.getElementById("taskInput");
const saveTaskBtn = document.getElementById("saveTaskBtn")
const taskList = document.getElementById("taskList");
const completedTaskList = document.getElementById("completedTaskList");

function handleAddTask(){
    const value = taskInput.value.trim();

    if (!isValidInput(value)) {
        alert("EMPTY FIELDS!!");
        return;
    }
    addTask(value);
    clearInput(taskInput);
}

function createTaskElement(taskText) {
    const li = document.createElement("li");
    li.textContent = taskText;

    const delTaskBtn = document.createElement("button");
    delTaskBtn.textContent = "X";
    
    li.addEventListener("click", () => {
        li.classList.toggle("done");
         moveTask(li);
    });

    delTaskBtn.addEventListener("click",  (e)=> {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(delTaskBtn);

    return li;
}

function addTask(taskText) {
    const taskEl = createTaskElement(taskText);
    taskList.appendChild(taskEl);
}

function clearInput(taskInput) {
    taskInput.value = "";
}

function isValidInput(value) {
    return value.trim() !== "";
}

function moveTask(li) {
    if (li.classList.contains("done")) {
        completedTaskList.appendChild(li);
    } else {
        taskList.appendChild(li);
    }
}

saveTaskBtn.addEventListener("click", handleAddTask);