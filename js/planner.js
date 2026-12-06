// ===== ACADEMIC PLANNER =====
// Tasks are kept in an array. Every change (add, complete, delete) updates the array,
// saves it in the browser (localStorage) and redraws the list on the page.

const STORAGE_KEY = 'maxwell-academic-planner';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const filterButtons = document.querySelectorAll('.filter-btn');
const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const pendingTasksEl = document.getElementById('pending-tasks');
const progressPercentEl = document.getElementById('progress-percent');
const progressBarEl = document.getElementById('progress-bar');

let currentFilter = 'all';
let tasks = loadTasks();

// Load saved tasks, or start with a few examples the first time
function loadTasks() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    // Some browsers block storage (e.g. private mode); the planner still works for this visit.
  }

  if (!saved) {
    return [
      { id: 1, text: 'Submit COS 106 portfolio website', completed: false },
      { id: 2, text: 'Finish Jesus Fest countdown designs', completed: true },
      { id: 3, text: 'Revise HTML forms and tables', completed: false }
    ];
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // Storage unavailable: changes last until the page is closed.
  }
}

// Update the numbers and the progress bar
function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
  progressPercentEl.textContent = `${percent}%`;
  progressBarEl.style.width = `${percent}%`;
}

// Which tasks to show for the selected filter button
function getVisibleTasks() {
  if (currentFilter === 'pending') return tasks.filter((task) => !task.completed);
  if (currentFilter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}

// Draw the task list on the page
function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = '';
  emptyState.classList.toggle('hidden', visibleTasks.length > 0);

  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = task.completed ? 'task-item completed' : 'task-item';

    const main = document.createElement('label');
    main.className = 'task-main';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text; // textContent keeps typed text safe (no HTML is run)

    main.append(checkbox, text);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'task-btn toggle';
    toggleButton.textContent = task.completed ? 'Undo' : 'Done';
    toggleButton.setAttribute('aria-label', `${toggleButton.textContent}: ${task.text}`);
    toggleButton.addEventListener('click', () => toggleTask(task.id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'task-btn delete';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete: ${task.text}`);
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    actions.append(toggleButton, deleteButton);
    item.append(main, actions);
    taskList.appendChild(item);
  });

  updateSummary();
}

// ADD a task
function addTask(text) {
  tasks.unshift({ id: Date.now(), text, completed: false });
  saveTasks();
  renderTasks();
}

// MARK a task as completed (or not)
function toggleTask(taskId) {
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// DELETE a task
function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

// The form handles both the "Add task" button and the Enter key
taskForm.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading
  const value = taskInput.value.trim();
  if (!value) {
    taskInput.focus();
    return;
  }
  addTask(value);
  taskInput.value = '';
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    renderTasks();
  });
});

renderTasks();
