const taskInput = document.getElementById("taskInput");
const saveTaskBtn = document.getElementById("saveTaskBtn")
const taskList = document.getElementById("taskList");
const completedTaskList = document.getElementById("completedTaskList");
const totalTaskEl = document.getElementById("totalTask");
const completedTaskEl =  document.getElementById("completedTotalTask");
const showCompletedTaskBtn = document.getElementById("showCompletedTaskBtn");

let currentFilter = "all";

let tasks = [
    {text: "gym" , completed:true },
    {text: "run", completed: false},
    {text: "Code", completed: false, priority: "high"}
];

loadTask();

function handleAddTask(){
    const value = taskInput.value.trim();
    
    if (!isValidInput(value)) {
        alert("EMPTY FIELDS!!");
        return;
    }

    tasks.push({ text: value, completed: false });

    saveTask();
    renderTask();
    clearInput(taskInput);
}

function clearInput(taskInput) {
    taskInput.value = "";
}

function isValidInput(value) {
    return value.length > 0;
}

function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTask() {
    const stored = localStorage.getItem("tasks");

    if (stored) {
        tasks = JSON.parse(stored)
    }
    renderTask();
}

function renderTask() {
    taskList.innerHTML = "";
    completedTaskList.innerHTML = "";

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    totalTaskEl.textContent = total;
    
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    completedTaskEl.textContent = `${completed} (${percentage}%)`;

    let displayTask = tasks;
    if (currentFilter === "completed") {
        displayTask = tasks.filter(t => t.completed);
    } 


   tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        li.appendChild(span);

        if (task.completed) {
            li.classList.add("done");
            completedTaskList.appendChild(li);
        }  else {
            taskList.appendChild(li);
        }
        
        //TOGGLE COMPLETE
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTask();
            renderTask();
        });

        li.appendChild(checkbox);

        //EDIT MODE (DOUBLE CLICK)
        span.addEventListener("dblclick", (e) => {
            e.stopPropagation();

            const input =  document.createElement("input");
            input.type = "text";
            input.value = task.text;

            li.replaceChild(input, span);
            input.focus();

            function saveEdit() {
                const newValue = input.value.trim();

                if (newValue === "") {
                    tasks.splice(index, 1);
                } else {
                    tasks[index].text = newValue;
                }
                saveTask();
                renderTask();
            }
            input.addEventListener("blur", saveEdit);

            input.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    saveEdit();
                }
            });

            input.addEventListener("keydown", (Esc) => {
                if (Esc.key === "Escape") {
        
                    renderTask();
                }
            });
        });

        //DELETE BUTTON
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTask();
            renderTask();
        });
        li.appendChild(delBtn); 
   });
}

saveTaskBtn.addEventListener("click", handleAddTask);

showCompletedTaskBtn.addEventListener("click", () => {
    currentFilter = "completed";
    renderTask();
});