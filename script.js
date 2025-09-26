const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const todoList = document.getElementById("todo-list");

// create delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// load in localStorage
window.addEventListener("load", function () {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(({ text, done, createdAt, updatedAt }) => {
    createTask(text, done, createdAt, updatedAt);
  });
});

// save tasks
function saveTasks() {
  const allTasks = [];
  document.querySelectorAll("#todo-list li").forEach(li => {
    const text = li.querySelector(".task-text").textContent;
    const done = li.classList.contains("done");
    const createdAt = li.dataset.createdAt;
    const updatedAt = li.dataset.updatedAt;
    allTasks.push({ text, done, createdAt, updatedAt });
  });
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

// create new task
function createTask(taskText, isDone = false, createdAt = null, updatedAt = null) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("task-text");

  const timestamps = document.createElement("small");
  timestamps.classList.add("timestamps");

  const now = new Date();
  const createdTime = createdAt || now.toISOString();
  const updatedTime = updatedAt || createdTime;

  timestamps.textContent = `submit: ${new Date(createdTime).toLocaleString()} 
  | edit: ${new Date(updatedTime).toLocaleString()}`;

  //btn delete
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
  deleteBtn.classList.add("delete-btn");

  // btn details
  const detailsBtn = document.createElement("button");
  detailsBtn.textContent = "detaile";
  detailsBtn.classList.add("details-btn");

  const detailsDiv = document.createElement("div");
  detailsDiv.classList.add("task-details");
  detailsDiv.textContent = "here is a ststic text for details of the work";
  detailsDiv.style.display = "none";

  detailsBtn.addEventListener("click", () => {
    detailsDiv.classList.toggle("active");
    detailsDiv.style.display = detailsDiv.style.display === "none" ? "block" : "none";
  });


  //  edit btn (only ui)
  const editBtn = document.createElement("button");
  editBtn.textContent = "edit";
  editBtn.classList.add("edit-btn");

  // paste elements
  li.appendChild(span);
  li.appendChild(timestamps);
  li.appendChild(deleteBtn);
  li.appendChild(detailsBtn);
  li.appendChild(editBtn);
  li.appendChild(detailsDiv);
  todoList.appendChild(li);

  if (isDone) li.classList.add("done");

  // change the ststus of doing
  span.addEventListener("click", function () {
    li.classList.toggle("done");
    saveTasks();
  });

  // delete with delay(with promise)
  deleteBtn.addEventListener("click", function () {
  li.classList.add("fade-out");
  new Promise(resolve => {
    setTimeout(resolve, 7000);
  }).then(() => {
    li.remove();
    saveTasks();
  });
});

  // double click to change task
  span.addEventListener("dblclick", function () {
    const currentText = span.textContent;
    const inputEdit = document.createElement("input");
    inputEdit.type = "text";
    inputEdit.value = currentText;
    inputEdit.classList.add("edit-input");

    li.replaceChild(inputEdit, span);
    inputEdit.focus();

    function saveEdit() {
      const newText = inputEdit.value.trim();
      if (newText !== "") {
        const newUpdatedTime = new Date().toISOString();
        span.textContent = newText;
        li.replaceChild(span, inputEdit);
        timestamps.textContent = `submit: ${new Date(createdTime).toLocaleString()} 
        | edit: ${new Date(newUpdatedTime).toLocaleString()}`;
        li.dataset.updatedAt = newUpdatedTime;
        saveTasks();
      } else {
        li.remove();
        saveTasks();
      }
    }

    inputEdit.addEventListener("keypress", function (e) {
      if (e.key === "Enter") saveEdit();
    });

    inputEdit.addEventListener("blur", saveEdit);
  });

  li.dataset.createdAt = createdTime;
  li.dataset.updatedAt = updatedTime;
}

// add task with delay
addButton.addEventListener("click", async function () {
  const taskText = input.value.trim();
  if (taskText === "") return;

  await delay(5000); // 1 seconds delay
  createTask(taskText);
  saveTasks();
  input.value = "";
});

// add task with enter
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addButton.click();
  }
});
