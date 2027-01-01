
const field = document.querySelector("#entry");
const addButton = document.querySelector("#add");
const undoButton = document.querySelector("#undo");
const list = document.querySelector("#tasks");
const count = document.querySelector("#count");
const feedback = document.querySelector("#feedback");

addButton.textContent = "Add Task";

// Load saved tasks or use default tasks
let tasks;
try {
    tasks = JSON.parse(localStorage.getItem("data"));

    if (!Array.isArray(tasks)) {
        tasks = ["Open the notes", "Try the example"];
    }
} catch (error) {
    tasks = ["Open the notes", "Try the example"];
}

// Display tasks
function renderTasks() {
    list.textContent = "";

    for (let i = 0; i < tasks.length; i++) {
        const row = document.createElement("li");
        row.textContent = tasks[i];
        list.append(row);
    }

    count.textContent = tasks.length +
        (tasks.length === 1 ? " task" : " tasks");

    undoButton.disabled = tasks.length === 0;

    saveData();
}

// Add a new task
function addTask() {
    const text = field.value.trim();

    if (text === "") {
        feedback.textContent = "You must write something!";
        feedback.style.color = "red";
        feedback.style.backgroundColor = "lightpink";
        feedback.style.padding = "10px";
        feedback.style.borderRadius = "5px";

        setTimeout(() => {
            feedback.textContent = "";
            feedback.style.backgroundColor = "";
        }, 2000);

        return;
    }

    feedback.textContent = "";

    tasks.push(text);
    field.value = "";

    renderTasks();

    const message = document.getElementById("message");

    message.innerText = "Successfully Added!";
    message.style.color = "green";
    message.style.backgroundColor = "lightblue";
    message.style.padding = "10px";
    message.style.borderRadius = "5px";
    message.style.fontWeight = "bold";

    setTimeout(() => {
        message.innerText = "";
        message.style.backgroundColor = "";
    }, 3000);
}

// Remove the last task
function removeLast() {
    if (tasks.length === 0) {
        return;
    }

    tasks.pop();

    renderTasks();

    const message = document.getElementById("message");

    message.innerText = "Successfully removed!";
    message.style.color = "red";
    message.style.backgroundColor = "lightblue";
    message.style.padding = "10px";
    message.style.borderRadius = "5px";
    message.style.fontWeight = "bold";

    setTimeout(() => {
        message.innerText = "";
        message.style.backgroundColor = "";
    }, 2000);
}

// Save tasks to localStorage
function saveData() {
    localStorage.setItem("data", JSON.stringify(tasks));
}

// Show saved tasks
function showTask() {
    const savedData = localStorage.getItem("data");

    if (savedData) {
        tasks = JSON.parse(savedData);
    }

    renderTasks();
}

// Event listeners
undoButton.addEventListener("click", removeLast);
addButton.addEventListener("click", addTask);

// Display saved tasks when the page loads
showTask();