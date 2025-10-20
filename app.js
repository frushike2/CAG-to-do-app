const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.className = 'toggle';
  toggle.setAttribute('aria-label', 'Toggle completed');
  toggle.addEventListener('change', () => {
    li.classList.toggle('completed', toggle.checked);
  });
  li.append(toggle, text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); });
addBtn.addEventListener('click', addTask);
