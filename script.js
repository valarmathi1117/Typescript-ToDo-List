var taskInput = document.getElementById("task-text");
var taskDate = document.getElementById("task-date");
var addTaskBtn = document.getElementById("add-task");
var taskList = document.getElementById("task-list");
var themeToggle = document.getElementById("theme-toggle");
var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
var darkMode = JSON.parse(localStorage.getItem("darkMode") || "false");
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(function (task, index) {
        var li = document.createElement("li");
        li.className = "task";
        if (task.completed) {
            li.classList.add("completed");
        }
        var left = document.createElement("div");
        var span = document.createElement("span");
        span.textContent = task.text;
        span.addEventListener("click", function () {
            toggleTask(index);
        });
        left.appendChild(span);
        if (task.date) {
            var small = document.createElement("small");
            small.textContent = "Due: " + task.date;
            left.appendChild(small);
        }
        var right = document.createElement("div");
        var editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.addEventListener("click", function () {
            editTask(index);
        });
        right.appendChild(editBtn);
        var delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.addEventListener("click", function () {
            deleteTask(index);
        });
        right.appendChild(delBtn);
        li.appendChild(left);
        li.appendChild(right);
        taskList.appendChild(li);
    });
}
function addTask() {
    var text = taskInput.value.trim();
    var date = taskDate.value;
    if (text === "") {
        alert("Please enter a task");
        return;
    }
    tasks.push({
        text: text,
        date: date,
        completed: false
    });
    saveTasks();
    renderTasks();
    taskInput.value = "";
    taskDate.value = "";
}
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}
function editTask(index) {
    var newText = prompt("Edit your task", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
    }
}
function applyTheme() {
    if (darkMode) {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
    }
    else {
        document.body.classList.remove("dark");
        themeToggle.textContent = "🌙";
    }
}
themeToggle.addEventListener("click", function () {
    darkMode = !darkMode;
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    applyTheme();
});
applyTheme();
renderTasks();
