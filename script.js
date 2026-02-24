// Task Manager Application
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.isLightMode = false;
        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.initDatePicker();
        this.loadTheme();
        this.renderTasks();
        this.updateStats();
        this.checkReminders();
        setInterval(() => this.checkReminders(), 60000);
    }

    cacheDOM() {
        this.taskForm = document.getElementById('taskForm');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.progressValue = document.getElementById('progressValue');
        this.progressFill = document.getElementById('progressFill');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.searchInput = document.getElementById('searchInput');
        this.editModal = document.getElementById('editModal');
        this.editForm = document.getElementById('editForm');
        this.closeModalBtn = document.getElementById('closeModal');
        this.cancelEditBtn = document.getElementById('cancelEdit');
        this.saveEditBtn = document.getElementById('saveEdit');
        this.themeToggle = document.getElementById('themeToggle');
    }

    bindEvents() {
        this.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderTasks();
            });
        });

        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                this.currentFilter = link.dataset.filter;
                this.renderTasks();
            });
        });

        this.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderTasks();
        });

        this.closeModalBtn.addEventListener('click', () => this.closeEditModal());
        this.cancelEditBtn.addEventListener('click', () => this.closeEditModal());
        this.saveEditBtn.addEventListener('click', () => this.saveEditedTask());
        
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) {
                this.closeEditModal();
            }
        });

        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeEditModal();
            }
        });
    }

    initDatePicker() {
        // Initialize Flatpickr for Add Task form
        flatpickr('#taskDueDate', {
            enableTime: true,
            dateFormat: 'Y-m-d h:i K',
            minDate: 'today',
            defaultHour: new Date().getHours(),
            defaultMinute: new Date().getMinutes(),
            theme: this.isLightMode ? 'light' : 'dark',
            onChange: (selectedDates, dateStr) => {
                // Store the formatted date
                document.getElementById('taskDueDate').dataset.formatted = dateStr;
            }
        });
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            this.isLightMode = true;
            document.body.classList.add('light-mode');
        }
    }

    toggleTheme() {
        this.isLightMode = !this.isLightMode;
        document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', this.isLightMode ? 'light' : 'dark');
        
        // Update flatpickr theme
        const editDueDate = document.getElementById('editTaskDueDate');
        if (editDueDate._flatpickr) {
            editDueDate._flatpickr.config.theme = this.isLightMode ? 'light' : 'dark';
        }
    }

    loadTasks() {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addTask() {
        const title = document.getElementById('taskTitle').value.trim();
        const dueDateInput = document.getElementById('taskDueDate').value;
        const description = document.getElementById('taskDescription').value.trim();
        const priority = document.getElementById('taskPriority').value;

        if (!title || !dueDateInput) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Convert flatpickr format to ISO format
        const dueDate = new Date(dueDateInput).toISOString();

        const task = {
            id: this.generateId(),
            title,
            description,
            dueDate,
            priority,
            completed: false,
            createdAt: new Date().toISOString(),
            reminderShown: false
        };

        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.taskForm.reset();
        
        // Reinitialize date picker
        document.getElementById('taskDueDate')._flatpickr.setDate(new Date());
        
        this.showNotification('Task added successfully!', 'success');
    }

    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.showNotification('Task deleted successfully!', 'success');
        }
    }

    toggleTaskCompletion(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            
            const message = task.completed ? 'Task marked as complete!' : 'Task marked as incomplete';
            this.showNotification(message, 'success');
        }
    }

    openEditModal(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            document.getElementById('editTaskId').value = task.id;
            document.getElementById('editTaskTitle').value = task.title;
            document.getElementById('editTaskPriority').value = task.priority || 'medium';
            document.getElementById('editTaskDescription').value = task.description || '';
            
            // Initialize flatpickr for edit modal
            const editDueDate = document.getElementById('editTaskDueDate');
            if (editDueDate._flatpickr) {
                editDueDate._flatpickr.destroy();
            }
            
            flatpickr('#editTaskDueDate', {
                enableTime: true,
                dateFormat: 'Y-m-d h:i K',
                defaultDate: new Date(task.dueDate),
                minDate: 'today',
                theme: this.isLightMode ? 'light' : 'dark'
            });
            
            this.editModal.classList.add('active');
        }
    }

    closeEditModal() {
        this.editModal.classList.remove('active');
        this.editForm.reset();
    }

    saveEditedTask() {
        const id = document.getElementById('editTaskId').value;
        const title = document.getElementById('editTaskTitle').value.trim();
        const dueDateInput = document.getElementById('editTaskDueDate').value;
        const description = document.getElementById('editTaskDescription').value.trim();
        const priority = document.getElementById('editTaskPriority').value;

        if (!title || !dueDateInput) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Convert flatpickr format to ISO format
        const dueDate = new Date(dueDateInput).toISOString();

        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.title = title;
            task.dueDate = dueDate;
            task.description = description;
            task.priority = priority;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.closeEditModal();
            this.showNotification('Task updated successfully!', 'success');
        }
    }

    getFilteredTasks() {
        let filtered = this.tasks;

        if (this.searchQuery) {
            filtered = filtered.filter(task => 
                task.title.toLowerCase().includes(this.searchQuery) ||
                (task.description && task.description.toLowerCase().includes(this.searchQuery))
            );
        }

        switch (this.currentFilter) {
            case 'pending':
                filtered = filtered.filter(task => !task.completed);
                break;
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
            case 'today':
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const tomorrow = new Date(today);
                tomorrow.setDate(tomorrow.getDate() + 1);
                filtered = filtered.filter(task => {
                    const dueDate = new Date(task.dueDate);
                    return dueDate >= today && dueDate < tomorrow;
                });
                break;
            case 'overdue':
                const now = new Date();
                filtered = filtered.filter(task => !task.completed && new Date(task.dueDate) < now);
                break;
        }

        const priorityOrder = { high: 0, medium: 1, low: 2 };
        filtered.sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return new Date(a.dueDate) - new Date(b.dueDate);
        });

        return filtered;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric',
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        };
        return date.toLocaleDateString('en-US', options);
    }

    getDateStatus(dueDate) {
        const now = new Date();
        const due = new Date(dueDate);
        const diffMs = due - now;
        const diffHours = diffMs / (1000 * 60 * 60);

        if (diffHours < 0) {
            return { status: 'overdue', label: 'Overdue' };
        } else if (diffHours <= 24) {
            return { status: 'approaching', label: 'Due Soon' };
        } else {
            return { status: 'normal', label: 'On Track' };
        }
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '';
            this.emptyState.style.display = 'block';
            return;
        }

        this.emptyState.style.display = 'none';
        this.taskList.innerHTML = filteredTasks.map(task => this.createTaskCard(task)).join('');
    }

    createTaskCard(task) {
        const dateStatus = this.getDateStatus(task.dueDate);
        const priorityLabel = { high: 'High', medium: 'Medium', low: 'Low' };
        
        return `
            <div class="task-card ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-header">
                    <input type="checkbox" class="task-checkbox" 
                        ${task.completed ? 'checked' : ''} 
                        onchange="taskManager.toggleTaskCompletion('${task.id}')">
                    <div class="task-content">
                        <div class="task-title-row">
                            <span class="task-title">${this.escapeHtml(task.title)}</span>
                            <span class="priority-badge ${task.priority}">${priorityLabel[task.priority]}</span>
                        </div>
                        ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
                        <div class="task-meta">
                            <span class="task-date ${dateStatus.status}">
                                🕒 ${this.formatDate(task.dueDate)}
                            </span>
                            <div class="task-actions">
                                <button class="btn btn-secondary btn-sm" onclick="taskManager.openEditModal('${task.id}')">
                                    ✏️ Edit
                                </button>
                                <button class="btn btn-danger btn-sm" onclick="taskManager.deleteTask('${task.id}')">
                                    🗑️ Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    updateStats() {
        const total = this.tasks.length;
        const pending = this.tasks.filter(t => !t.completed).length;
        const completed = this.tasks.filter(t => t.completed).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        this.totalTasksEl.textContent = total;
        this.pendingTasksEl.textContent = pending;
        this.completedTasksEl.textContent = completed;
        this.progressValue.textContent = percentage + '%';
        this.progressFill.style.width = percentage + '%';
    }

    checkReminders() {
        const now = new Date();
        const oneDayMs = 24 * 60 * 60 * 1000;

        this.tasks.forEach(task => {
            if (!task.completed && !task.reminderShown) {
                const dueDate = new Date(task.dueDate);
                const timeUntilDue = dueDate - now;

                if (timeUntilDue > 0 && timeUntilDue <= oneDayMs) {
                    task.reminderShown = true;
                    this.saveTasks();
                    this.showNotification(`⏰ Reminder: "${task.title}" is due soon!`, 'warning');
                }
            }
        });
    }

    clearCompleted() {
        const completedTasks = this.tasks.filter(t => t.completed);
        if (completedTasks.length === 0) {
            this.showNotification('No completed tasks to clear', 'warning');
            return;
        }

        if (confirm(`Are you sure you want to delete ${completedTasks.length} completed task(s)?`)) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.showNotification('Completed tasks cleared!', 'success');
        }
    }

    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Tasks exported successfully!', 'success');
    }

    showNotification(message, type = 'success') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `<span>${type === 'success' ? '✓' : type === 'warning' ? '⚠' : '✕'}</span> ${message}`;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the Task Manager
const taskManager = new TaskManager();