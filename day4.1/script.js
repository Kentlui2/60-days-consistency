const saveBtn  =document.getElementById("saveBtn");
const input = document.getElementById("inputTask");
const list = document.getElementById("taskList");
const doneList = document.getElementById("doneTask");

saveBtn.addEventListener("click", () => {
    const task  = input.value;

    if (task === "") {
        alert("ENTER A TASK!!") 
        return; 
    }
       
    const li = document.createElement("li");
    li.textContent = task;
    const delBtn = document.createElement("delBtn");
    delBtn.style.textContent = "X";

    delBtn.addEventListener("click", (X)=> {
    
    });

    //mark as done task
    li.addEventListener("click", ()=> {
        li.style.textDecoration = "line-through";

        doneList.appendChild(li);
    });

    list.appendChild(li);
    delBtn.appendChild(delBtn);
    input.value = "";
});