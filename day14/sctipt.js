const taskInput = document.getElementById("taskInput");
const saveTaskBtn = document.getElementById("saveTaskBtn")
const taskContainer = document.getElementById("taskContainer");
const totalTaskEl = document.getElementById("totalTask");
const completedTaskEl =  document.getElementById("completedTotalTask");
const showCompletedTask = document.getElementById("showCompletedTask");
const showAllTask = document.getElementById("showAllTask");
const showActiveTask = document.getElementById("showActiveTask");
const clearCompletedTaskBtn = document.getElementById("clearCompletedTaskBtn");

// STATE LAYER
let filter = "all";

let tasks = [
    {
    id: Date.now(),
    text: "code",
    completed: false,
    createdAt: Date.now(),
    priority: "high"
    }
];

loadTask();

function handleAddTask(){
    const value = taskInput.value.trim();
    
    if (!isValidInput(value)) {
        alert("EMPTY FIELDS!!");
        return;
    }

    tasks.push({ 
        id: Date.now(),
        text: value,
        completed: false,
        createdAt: new Date(),
        priority: "normal"
    });

    saveTask();
    renderTask();
    clearInput(taskInput);
}


// LOGIC LAYER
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

function clearCompletedTask() {
    tasks = tasks.filter(t => !t.completed)
    saveTask();
    renderTask();
}

 function getFilteredTask(tasks, filter) {
    if (filter === "completed") return tasks.filter(t => t.completed); //COMPLETED
    if (filter === "active") return tasks.filter(t => !t.completed);  //ACTIVE
    return tasks; // default all
} 

function toggleTask(id) {
    tasks = tasks.map(t => 
        t.id === id ? { ...t, completed: !t.completed } : t);
    saveTask();
    renderTask();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTask();
    renderTask();
}

// UI layer
function Header() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    totalTaskEl.textContent = total;
    
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    completedTaskEl.textContent = `${completed} (${percentage}%)`;
}

function TaskList(taskArray) {
    const fragment = document.createDocumentFragment();

    taskArray.forEach(task => {
        const li = TaskItem(task);
        fragment.appendChild(li);
    })
    return fragment;
}

function TaskItem(task) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
    
        if (task.completed) {
            li.classList.add("done");
        }
        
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
                    deleteTask(task.id);
                    return;
                } 
                tasks = tasks.map(t => t.id === task.id ? 
                    { ...t, text: newValue } : t);
           
                saveTask();
                renderTask();
                }
                input.addEventListener("blur", saveEdit);
                input.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") saveEdit();
                    if (e.key === "Escape") renderTask();
                });
        });

        //TOGGLE COMPLETE
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("click", () => toggleTask(task.id));

        //DELETE BUTTON
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        
        delBtn.addEventListener("click", () => deleteTask(task.id));

        li.append(span, checkbox, delBtn); 
        return li;
}

function renderTask() {
    taskContainer.innerHTML = "";

    Header();

    const displayTask = getFilteredTask(tasks, filter);
    
    const list = TaskList(displayTask);
    taskContainer.appendChild(list);
}

saveTaskBtn.addEventListener("click", handleAddTask);

showCompletedTask.addEventListener("click", () => {
     filter = "completed";
     renderTask();
});
showAllTask.addEventListener("click", () => {
    filter = "all";
    renderTask();
});

showActiveTask.addEventListener("click", () => {
    filter = "active";
    renderTask();
});

clearCompletedTaskBtn.addEventListener("click", clearCompletedTask);
