// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

// 保存されたタスクを読み込む
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// IDが重複しないようにする
let nextId = tasks.length > 0
  ? Math.max(...tasks.map(task => task.id)) + 1
  : 1;

let filter = 'all'; // 'all'（すべて） / 'active'（未完了） / 'done'（完了済み）
let editingId = null; // 編集中のタスクのID（編集していないときは null）
let keyword = ''; // 検索の文字

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const dueDateInput = document.getElementById('due-date-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-button');
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', () => {
  keyword = searchInput.value;
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  });
});

// 今のフィルタと検索の両方に合うタスクだけを返す
function getVisibleTasks() {
  return tasks.filter((t) => {
    if (filter === 'active' && t.done) return false;
    if (filter === 'done' && !t.done) return false;
    return t.title.includes(keyword);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.push({
    id: nextId,
    title: title,
    done: false,
    dueDate: dueDateInput.value,
  });
  nextId += 1;
  input.value = '';
  dueDateInput.value = '';
  render();
});

function render() {
  // タスクをlocalStorageに保存する
  localStorage.setItem('tasks', JSON.stringify(tasks));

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

  // フィルタで絞り込んだタスクを、期限が近い順に並び替える（期限なしは最後）
  const sortedTasks = [...visibleTasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  });

  sortedTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    // 期限を過ぎた未完了タスクを強調する（日付は YYYY-MM-DD の文字列で比べる）
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (!task.done && task.dueDate && task.dueDate < today) li.classList.add('overdue');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      render();
    });

    // 編集中のタスクは <input>、それ以外は <span> でタイトルを表示する
    let titleElement;
    let editButton;

    if (task.id === editingId) {
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'edit-input';
      editInput.value = task.title;

      const save = () => {
        const newTitle = editInput.value.trim();
        if (newTitle) task.title = newTitle; // 空文字なら保存しない（元のタイトルのまま）
        editingId = null;
        render();
      };

      editInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') save();
        if (event.key === 'Escape') {
          editingId = null; // キャンセル
          render();
        }
      });

      editButton = document.createElement('button');
      editButton.className = 'edit-button';
      editButton.textContent = '保存';
      editButton.addEventListener('click', save);

      titleElement = editInput;
    } else {
      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.title;

      editButton = document.createElement('button');
      editButton.className = 'edit-button';
      editButton.textContent = '編集';
      editButton.addEventListener('click', () => {
        editingId = task.id;
        render();
      });

      titleElement = span;
    }

    const dueDate = document.createElement('span');
    dueDate.className = 'due-date';
    dueDate.textContent = task.dueDate ? `期限: ${task.dueDate}` : '';

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      if (editingId === task.id) editingId = null;
      render();
    });

    li.append(checkbox, titleElement, dueDate, editButton, deleteButton);
    list.appendChild(li);
  });

  // 編集中の入力欄にカーソルを合わせる
  const activeInput = list.querySelector('.edit-input');
  if (activeInput) activeInput.focus();

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();
