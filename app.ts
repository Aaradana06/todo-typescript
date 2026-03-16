const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

function addTask(): void {
    const task: string = taskInput.value.trim();

    if (task === "") return;

    const li: HTMLLIElement = document.createElement("li");
    li.textContent = task;

    const actions: HTMLDivElement = document.createElement("div");
    actions.className = "actions";

    const completeBtn: HTMLButtonElement = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.className = "complete-btn";

    completeBtn.onclick = (): void => {
        li.classList.toggle("completed");
    };

    const deleteBtn: HTMLButtonElement = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = (): void => {
        li.remove();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(actions);
    taskList.appendChild(li);

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);
