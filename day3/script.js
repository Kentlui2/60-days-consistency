const addBtn = document.getElementById("addBtn");
const Input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const completedTask = document.getElementById("compTask");

addBtn.addEventListener("click", () => {
    const task = Input.value;
    
    if (task === "") {
        alert("Please enter a task!");
        return;
    }


    const li = document.createElement("li");
    li.textContent = task; 

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
     /*delete button X*/
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });
    /*Done task*/
    li.addEventListener("click", () => {
        li.style.textDecoration = "line-through";

        completedTask.appendChild(li);
    });
     /*keypress enter*/
    Input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
    });     

    li.appendChild(deleteBtn);
    list.append(li);

    Input.value = "";
});



