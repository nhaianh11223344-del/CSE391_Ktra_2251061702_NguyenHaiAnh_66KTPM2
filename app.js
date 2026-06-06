let tasks = [
  {
    "id": 1,
    "task": "Go to gym",
    "priority": "High",
    "status": "To Do"
  },
  {
    "id": 2,
    "task": "Read a book",
    "priority": "Low",
    "status": "Done"
  },
  {
    "id": 3,
    "task": "Go to market",
    "priority": "Medium",
    "status": "In Progress"
  },
  {
    "id": 4,
    "task": "Finish report",
    "priority": "High",
    "status": "To Do"
  },
  {
    "id": 5,
    "task": "Learn Bootstrap",
    "priority": "Low",
    "status": "Done"
  }

];

let selectedPriority = "Low";
let editingId = null;

renderTasks();

function renderTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        let priorityClass = "";

        switch (task.priority) {
            case "High":
                priorityClass = "priority-high";
                break;
            case "Medium":
                priorityClass = "priority-medium";
                break;
            case "Low":
                priorityClass = "priority-low";
                break;
        }

        taskList.innerHTML += `
        <div class="task-card">

            <div>
                <div class="small-title">Task</div>
                <div class="task-name">${task.task}</div>
            </div>

            <div>
                <div class="small-title">Priority</div>
                <div class="${priorityClass}">
                    ${task.priority}
                </div>
            </div>

            <div>
                <span class="status">${task.status}</span>
            </div>

            <div class="radio-circle"></div>

            <div class="action">
                <i class="bi bi-pencil-square edit"
                   onclick="editTask(${task.id})"></i>

                <i class="bi bi-trash delete"
                   onclick="deleteTask(${task.id})"></i>
            </div>

        </div>
        `;
    });
}

document
.querySelectorAll(".priority-btn")
.forEach(btn => {

    btn.addEventListener("click", function () {

        document
            .querySelectorAll(".priority-btn")
            .forEach(item =>
                item.classList.remove("activePriority")
            );

        this.classList.add("activePriority");

        selectedPriority =
            this.dataset.priority;
    });
});

document
.getElementById("saveBtn")
.addEventListener("click", saveTask);

function saveTask() {

    const taskName =
        document.getElementById("taskName")
        .value
        .trim();

    const error =
        document.getElementById("error");

    error.innerHTML = "";

    if (taskName === "") {

        error.innerHTML =
            "Task name is required";

        return;
    }

    if (taskName.length > 100) {

        error.innerHTML =
            "Task name cannot exceed 100 characters";

        return;
    }

    if (editingId !== null) {

        const task =
            tasks.find(
                t => t.id === editingId
            );

        task.task = taskName;
        task.priority = selectedPriority;

        editingId = null;

        document
            .querySelector(".modal-title")
            .innerText = "Add Task";

        document
            .getElementById("saveBtn")
            .innerText = "Add";

    } else {

        tasks.push({
            id: Date.now(),
            task: taskName,
            priority: selectedPriority,
            status: "To Do"
        });
    }

    renderTasks();

    document
        .getElementById("taskName")
        .value = "";

    bootstrap.Modal
        .getInstance(
            document.getElementById("taskModal")
        )
        .hide();
}

function editTask(id) {

    const task =
        tasks.find(
            t => t.id === id
        );

    editingId = id;

    document
        .getElementById("taskName")
        .value = task.task;

    selectedPriority =
        task.priority;

    document
        .querySelectorAll(".priority-btn")
        .forEach(btn => {

            btn.classList.remove("activePriority");

            if (
                btn.dataset.priority === task.priority
            ) {
                btn.classList.add("activePriority");
            }
        });

    document
        .querySelector(".modal-title")
        .innerText = "Edit Task";

    document
        .getElementById("saveBtn")
        .innerText = "Update";

    const modal =
        new bootstrap.Modal(
            document.getElementById("taskModal")
        );

    modal.show();
}

function deleteTask(id) {

    if (confirm("Delete this task?")) {

        tasks =
            tasks.filter(
                t => t.id !== id
            );

        renderTasks();
    }
}

window.editTask = editTask;
window.deleteTask = deleteTask;