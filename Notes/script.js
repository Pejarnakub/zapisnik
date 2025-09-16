const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const pencilSound = document.getElementById('pencil-sound');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Vykreslit úkoly při načtení
todos.forEach(renderTodo);

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    const todo = { 
    text, 
    done: false, 
    date: new Date().toLocaleDateString('cs-CZ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
  })
};
    todos.push(todo);
    saveTodos();
    renderTodo(todo);
    input.value = '';
    pencilSound.currentTime = 0;
    pencilSound.play();
  }
});

function renderTodo(todo, index = todos.length - 1) {
  const li = document.createElement('li');
  if (todo.done) li.classList.add('done');

  li.innerHTML = `
    <span><strong>${todo.text}</strong><br><small>${todo.date}</small></span>

    <div>
      <button onclick="toggleDone(${index})">✔</button>
      <button onclick="deleteTodo(${index})">🗑</button>
    </div>
  `;
  list.appendChild(li);
}

function toggleDone(index) {
  todos[index].done = !todos[index].done;
  pencilSound.currentTime = 0;
  pencilSound.play();

  saveAndRender();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveAndRender();
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function saveAndRender() {
  list.innerHTML = '';
  saveTodos();
  todos.forEach(renderTodo);
}
