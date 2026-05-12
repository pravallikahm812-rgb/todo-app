let taskList = document.getElementById("taskList");

window.onload = function () {
    showTasks();
};

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    showTasks();
}

function showTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskList.innerHTML = "";
    updateTaskCount();

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-buttons">

    <button class="complete-btn"
        onclick="completeTask(${index})">
        Complete
    </button>

    <button class="edit-btn"
        onclick="editTask(${index})">
        Edit
    </button>

    <button class="delete-btn"
        onclick="deleteTask(${index})">
        Delete
    </button>

</div>
        `;

        taskList.appendChild(li);
    });
}

function deleteTask(index) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();
}

function completeTask(index) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();
}
function editTask(index) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let updatedTask = prompt("Edit your task:", tasks[index].text);

    if (updatedTask !== null && updatedTask.trim() !== "") {

        tasks[index].text = updatedTask;

        localStorage.setItem("tasks", JSON.stringify(tasks));

        showTasks();
    }
}
function updateTaskCount() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let completed = tasks.filter(task => task.completed).length;

    document.getElementById("totalTasks").innerText =
        "Total Tasks: " + tasks.length;

    document.getElementById("completedTasks").innerText =
        "Completed Tasks: " + completed;
}
updateTaskCount();