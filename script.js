document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    const getTasks = () => {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    };

    const saveTasks = (tasks) => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTasks = () => {
        const tasks = getTasks();
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
                <button class="delete-btn" data-index="${index}">&times;</button>
            `;
            if (task.completed) {
                li.classList.add('completed');
            }
            taskList.appendChild(li);
        });
    };

    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText) {
            const tasks = getTasks();
            tasks.push({ text: taskText, completed: false });
            saveTasks(tasks);
            renderTasks();
            taskInput.value = '';
            taskInput.focus();
        }
    };

    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.tagName === 'SPAN') {
            const tasks = getTasks();
            const index = Array.from(taskList.children).indexOf(e.target.parentElement);
            tasks[index].completed = !tasks[index].completed;
            saveTasks(tasks);
            renderTasks();
        }

        if (e.target.classList.contains('delete-btn')) {
            const listItem = e.target.parentElement;
            listItem.classList.add('fade-out');
            
            listItem.addEventListener('animationend', () => {
                const tasks = getTasks();
                const index = e.target.dataset.index;
                tasks.splice(index, 1);
                saveTasks(tasks);
                renderTasks();
            });
        }
    });

    renderTasks();
});
