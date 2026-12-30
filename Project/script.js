const field = document.querySelector("#entry");
const addButton = document.querySelector("#add");
const undoButton = document.querySelector("#undo");
const list = document.querySelector("#tasks");
const count = document.querySelector("#count");
const feedback = document.querySelector("#feedback");
addButton.textContent = "Add Task"
 
const tasks = ["Open the notes", "Try the example"];

 
function renderTasks() {
  list.textContent = "";
for(let i = 0; i < tasks.length; i++){
  const row =document.createElement("li");
  row.textContent = tasks[i];
  list.append(row);
} 

  count.textContent = tasks.length + (tasks.length === 1 ? " task" : " tasks");
  undoButton.disabled = tasks.length === 0;
}
 
function addTask() {
  const text = field.value.trim();    //trim()

if (text === "") {
    feedback.textContent = "Please type your first task!";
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
  feedback.textContent ="";
  tasks.push(text);
  field.value ="";
  renderTasks();
  const message = document.getElementById("message");

  message.innerText = "Sucessfully Added!";
  message.style.color = "green";
  message.style.backgroundColor = "lightblue";
  message.style.padding = "10px";
  message.style.borderRadius = "5px";
  message.style.fontWeight = "bold";

  setTimeout(() =>{
    message.innerText = "";
    message.style.backgroundColor = "";
  },3000)
}
 
/*function removeLast() {
    tasks.pop();
    renderTasks();

    document.getElementById("message").innerText =
        "Successfully removed!";
}*/

function removeLast() {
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
 
undoButton.addEventListener("click", removeLast);
addButton.addEventListener("click",addTask);

renderTasks();
