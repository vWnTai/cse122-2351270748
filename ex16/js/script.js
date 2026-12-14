const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoListEl = document.getElementById('todo-list');
const remainingCountEl = document.getElementById('remaining-count');

let nextId = 4;
let todos = [
    { id: 1, title: 'Ôn tập HTML5 & CSS3 cơ bản', done: true },
    { id: 2, title: 'Hoàn thiện bài tập JavaScript DOM', done: false },
    { id: 3, title: 'Đẩy mã nguồn lên GitHub theo đúng quy chuẩn', done: false }
];

function updateRemainingCount() {
    const remaining = todos.filter(function (todo) {
        return !todo.done;
    }).length;

    remainingCountEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function renderTodos() {
    todoListEl.innerHTML = '';

    if (todos.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-state';
        emptyItem.textContent = 'Chưa có công việc nào. Hãy thêm việc mới ở trên!';
        todoListEl.appendChild(emptyItem);
        updateRemainingCount();
        return;
    }

    todos.forEach(function (todo) {
        const li = document.createElement('li');
        if (todo.done) {
            li.classList.add('done');
        }
        li.addEventListener('click', function () {
            toggleTodo(todo.id);
        });

        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';

        const checkbox = document.createElement('span');
        checkbox.className = 'checkbox';
        checkbox.textContent = todo.done ? '✓' : '';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'task-title';
        titleSpan.textContent = todo.title;

        taskItem.appendChild(checkbox);
        taskItem.appendChild(titleSpan);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'Xoá';
        deleteBtn.addEventListener('click', function (event) {
            event.stopPropagation();
            deleteTodo(todo.id);
        });

        li.appendChild(taskItem);
        li.appendChild(deleteBtn);
        todoListEl.appendChild(li);
    });

    updateRemainingCount();
}

function addTodo(title) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
        return;
    }

    todos.push({
        id: nextId++,
        title: trimmedTitle,
        done: false
    });

    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(function (todo) {
        if (todo.id === id) {
            return { ...todo, done: !todo.done };
        }
        return todo;
    });

    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });

    renderTodos();
}

todoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = '';
    todoInput.focus();
});

document.addEventListener('DOMContentLoaded', renderTodos);
