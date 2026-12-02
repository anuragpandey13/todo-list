const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  // Create list item
  const li = document.createElement('li');

  // Create task text span
  const span = document.createElement('span');
  span.textContent = text;
  span.addEventListener('click', function () {
    span.classList.toggle('done');
  });

  // Create delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'X';
  delBtn.className = 'delete-btn';
  delBtn.addEventListener('click', function () {
    taskList.removeChild(li);
  });

  // Append elements
  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  // Clear and refocus input
  taskInput.value = '';
  taskInput.focus();
}

// Add task on button click
addBtn.addEventListener('click', addTask);

// Add task on pressing Enter
taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});