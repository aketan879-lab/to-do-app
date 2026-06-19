const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active") {
            return !task.completed;
        }

        if(currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach((task,index) => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        li.dataset.index = tasks.indexOf(task);

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

taskList.addEventListener("click", (e) => {

    const index = e.target.closest("li").dataset.index;

    if(e.target.classList.contains("delete-btn")){

        tasks.splice(index,1);
    }

    if(e.target.classList.contains("complete-btn")){

        tasks[index].completed =
        !tasks[index].completed;
    }

    if(e.target.classList.contains("edit-btn")){

        let newText = prompt(
            "Edit Task",
            tasks[index].text
        );

        if(newText !== null &&
           newText.trim() !== ""){

            tasks[index].text = newText;
        }
    }

    saveTasks();
    renderTasks();
});

document.querySelectorAll(".filter-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        document
        .querySelectorAll(".filter-btn")
        .forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
        button.dataset.filter;

        renderTasks();
    });
});

renderTasks();