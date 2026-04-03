// 任务数据数组
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// DOM元素
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');

// 初始化页面
function init() {
    renderTodos();
    updateStats();
}

// 渲染任务列表
function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})">
            <label>${todo.text}</label>
            <button class="delete-btn" onclick="deleteTodo(${index})">×</button>
        `;
        todoList.appendChild(li);
    });
}

// 添加新任务
function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, completed: false });
        saveTodos();
        renderTodos();
        updateStats();
        todoInput.value = '';
    }
}

// 切换任务完成状态
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
    updateStats();
}

// 删除任务
function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
    updateStats();
}

// 保存任务到本地存储
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 更新任务统计信息
function updateStats() {
    const pending = todos.filter(todo => !todo.completed).length;
    const completed = todos.filter(todo => todo.completed).length;
    pendingCount.textContent = `未完成: ${pending}`;
    completedCount.textContent = `已完成: ${completed}`;
}

// 事件监听
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 初始化
init();