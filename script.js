let addTask = document.querySelector("#add");
let completed;
addTask.addEventListener("click",()=>{
    let taskText = prompt("Enter the task.");
    if(taskText && taskText.trim() !== ""){
        let taskCont = document.createElement("div");
        let checkBox = document.createElement("input");
        checkBox.value = '1';
        checkBox.type = "checkbox";
        checkBox.id = "task-" + Date.now();
        let label = document.createElement("label");
        label.htmlFor = checkBox.id;
        label.textContent = taskText;
        label.style.marginLeft = '1rem';
        taskCont.append(checkBox);
        taskCont.append(label);
        document.querySelector(".pending").append(taskCont);
    }
});

document.querySelector(".pending").addEventListener("change",function(event){
    if(event.target.type == "checkbox" && event.target.checked){
        let isConfirm = confirm("Is task completed ??");
        if(isConfirm){
            let parents = event.target.parentElement;
            document.querySelector(".completed").append(parents);
        }
        else{
            event.target.checked = false;
        }
    }
});

document.querySelector(".completed").addEventListener("change",function(event){
    if(event.target.type == "checkbox" && event.target.checked == false){
        let parents = event.target.parentElement;
        document.querySelector(".pending").append(parents);
    }
});


let deleteTaskBtn = document.querySelector("#delete");    
deleteTaskBtn.addEventListener("click", () => {
    let choice = prompt("From which column? (pending or completed)");
    if (!choice) return; 
    
    choice = choice.trim().toLowerCase();

    
    if (choice !== 'pending' && choice !== 'completed') {
        alert("Invalid choice. Please enter 'pending' or 'completed'.");
        return;
    }

    let taskToDelete = prompt("Enter the title of the task to delete.");
    if (!taskToDelete) return; 

    taskToDelete = taskToDelete.trim().toLowerCase();
    
    
    const container = document.querySelector(`.${choice}`);
    const listOfTasks = container.querySelectorAll("div");
    let taskFound = false;

    
    for (const taskElement of listOfTasks) {
       
        const label = taskElement.querySelector("label");
        const labelText = label.textContent.trim().toLowerCase();

       
        if (labelText === taskToDelete) {
            taskElement.remove(); 
            taskFound = true;
            break; 
        }
    }

    if (!taskFound) {
        alert("Task not found!");
    }
});