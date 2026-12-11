// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

let tasks = [];
let nextId = 1;
let filter = 'all'; // 'all'（すべて） / 'active'（未完了） / 'done'（完了済み）

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-button');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  });
});

// 今のフィルタに合うタスクだけを返す
function getVisibleTasks() {
  if (filter === 'active') return tasks.filter((t) => !t.done);
  if (filter === 'done') return tasks.filter((t) => t.done);
  return tasks;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.push({ id: nextId, title: title, done: false });
  nextId += 1;
  input.value = '';
  render();
});

function render() {
  list.innerHTML = '';

  // 選ばれているフィルタボタンにだけ is-active を付ける
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  const visibleTasks = getVisibleTasks();

  if (tasks.length > 0 && visibleTasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = '該当するタスクはありません';
    list.appendChild(empty);
  }

  visibleTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.title;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span, deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();