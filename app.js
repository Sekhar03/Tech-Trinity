const key = "project-dashboard-state";

const themeToggle = document.getElementById("themeToggle");
const progressInput = document.getElementById("progressInput");
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const notes = document.getElementById("notes");

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(key)) || { theme: "light", progress: 35, tasks: [], notes: "" };
  } catch {
    return { theme: "light", progress: 35, tasks: [], notes: "" };
  }
}

function saveState(state) {
  localStorage.setItem(key, JSON.stringify(state));
}

function renderTasks(state) {
  taskList.innerHTML = "";
  state.tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task}</span><button data-index="${index}" type="button">Remove</button>`;
    taskList.appendChild(li);
  });
}

const state = loadState();
if (state.theme === "dark") document.body.classList.add("dark");
progressInput.value = state.progress;
progressBar.style.width = `${state.progress}%`;
progressLabel.textContent = String(state.progress);
notes.value = state.notes;
renderTasks(state);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  state.theme = document.body.classList.contains("dark") ? "dark" : "light";
  saveState(state);
});

progressInput.addEventListener("input", () => {
  state.progress = Number(progressInput.value);
  progressBar.style.width = `${state.progress}%`;
  progressLabel.textContent = String(state.progress);
  saveState(state);
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = taskInput.value.trim();
  if (!task) return;
  state.tasks.push(task);
  taskInput.value = "";
  renderTasks(state);
  saveState(state);
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  const index = Number(button.getAttribute("data-index"));
  state.tasks.splice(index, 1);
  renderTasks(state);
  saveState(state);
});

notes.addEventListener("input", () => {
  state.notes = notes.value;
  saveState(state);
});
