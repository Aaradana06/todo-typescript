var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");
var addBtn = document.getElementById("addBtn");
function addTask() {
    var task = taskInput.value.trim();
    if (task === "")
        return;
    var li = document.createElement("li");
    li.textContent = task;
    var actions = document.createElement("div");
    actions.className = "actions";
    var completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = function () {
        li.classList.toggle("completed");
    };
    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function () {
        li.remove();
    };
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(actions);
    taskList.appendChild(li);
    taskInput.value = "";
}
addBtn.addEventListener("click", addTask);
