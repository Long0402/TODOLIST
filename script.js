let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => toggleTask(index);

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";
    if (task.done) span.classList.add("done");

    const edit = document.createElement("span");
    edit.className = "icon edit";
    edit.innerHTML = '<i class="fa-solid fa-pen"></i>';
    edit.onclick = () => editTask(index);

    const del = document.createElement("span");
    del.className = "icon delete";
    del.innerHTML = '<i class="fa-solid fa-trash"></i>';
    del.onclick = () => removeTask(index);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(del);
    li.appendChild(edit);

    list.appendChild(li);
  });

  save();
}

function addTask() {
  if (input.value.trim() === "") return;
  tasks.push({ text: input.value, done: false });
  input.value = "";
  render();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText;
    render();
  }
}

render();