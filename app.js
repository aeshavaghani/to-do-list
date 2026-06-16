/* ============================================
   TASKFLOW - JavaScript
   Modern Todo List Application with Sidebar
   ============================================ */

// Application Configuration
const CONFIG = {
    STORAGE_KEY: 'taskflow_tasks',
    THEME_KEY: 'taskflow_theme',
};

// Task Manager Class
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.draggedItem = null;
        this.currentFilter = 'all';
        this.currentNav = 'all';
        this.searchQuery = '';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initTheme();
        this.updateGreeting();
        this.setActiveNavigation('all');
        this.render();
    }

    setupEventListeners() {
        // Add Task Button
        const addTaskBtn = document.getElementById('addTaskBtn');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => this.addTask());
        }

        // Task Input - Enter to add
        const taskInput = document.getElementById('taskInput');
        if (taskInput) {
            taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addTask();
            });
        }

        // Search Input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase();
                this.render();
            });
        }

        // Sidebar Navigation Items
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const navType = e.currentTarget.dataset.nav;
                this.handleNavigation(navType);
                this.closeSidebar();
            });
        });

        // Bottom Navigation Items
        document.querySelectorAll('.bottom-nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const navType = e.currentTarget.dataset.nav;
                this.handleNavigation(navType);
            });
        });

        // Filter Buttons (All, Active, Completed)
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.currentNav = e.target.dataset.filter;
                this.render();
            });
        });

        // Clear Completed Button
        const clearCompletedBtn = document.getElementById('clearCompletedBtn');
        if (clearCompletedBtn) {
            clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        }

        // Theme Toggle Buttons
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Hamburger Menu
        const hamburger = document.getElementById('hamburger');
        if (hamburger) {
            hamburger.addEventListener('click', () => this.toggleSidebar());
        }

        // Sidebar Close Button
        const sidebarClose = document.getElementById('sidebarClose');
        if (sidebarClose) {
            sidebarClose.addEventListener('click', () => this.closeSidebar());
        }

        // Sidebar Overlay
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => this.closeSidebar());
        }

        // Close sidebar on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSidebar();
            }
        });
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const hamburger = document.getElementById('hamburger');

        if (sidebar) sidebar.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
        if (hamburger) hamburger.classList.toggle('active');
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const hamburger = document.getElementById('hamburger');

        if (sidebar) sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    }

    setActiveNavigation(navType) {
        document.querySelectorAll('.nav-item, .bottom-nav-item').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll(`[data-nav="${navType}"]`).forEach(btn => {
            btn.classList.add('active');
        });
    }

    handleNavigation(navType) {
        this.setActiveNavigation(navType);
        this.currentNav = navType;
        this.currentFilter = 'all';
        this.searchQuery = '';

        // Clear search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = '';
        }

        // Update filter buttons if it's one of the basic filters
        if (['all', 'active', 'completed'].includes(navType)) {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelector(`.filter-btn[data-filter="${navType}"]`)?.classList.add('active');
            this.currentFilter = navType;
        }

        this.render();
    }

    updateGreeting() {
        const hour = new Date().getHours();
        let greeting = 'Good morning! 👋';

        if (hour >= 12 && hour < 18) {
            greeting = 'Good afternoon! 👋';
        } else if (hour >= 18) {
            greeting = 'Good evening! 👋';
        }

        const greetingElement = document.getElementById('greetingText');
        if (greetingElement) {
            greetingElement.textContent = greeting;
        }
    }

    initTheme() {
        const savedTheme = localStorage.getItem(CONFIG.THEME_KEY) || 'light';
        this.setTheme(savedTheme);
    }

    toggleTheme() {
        const html = document.documentElement;
        const isDark = html.classList.contains('dark-mode');
        const newTheme = isDark ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        const html = document.documentElement;
        const themeToggle = document.getElementById('themeToggle');

        if (theme === 'dark') {
            html.classList.add('dark-mode');
            if (themeToggle) themeToggle.innerHTML = '☀️';
            localStorage.setItem(CONFIG.THEME_KEY, 'dark');
        } else {
            html.classList.remove('dark-mode');
            if (themeToggle) themeToggle.innerHTML = '🌙';
            localStorage.setItem(CONFIG.THEME_KEY, 'light');
        }
    }

    addTask() {
        const taskInput = document.getElementById('taskInput');
        const summaryInput = document.getElementById('summaryInput');
        const prioritySelect = document.getElementById('prioritySelect');
        const dueDateInput = document.getElementById('dueDateInput');

        if (!taskInput) return;

        const text = taskInput.value.trim();

        if (!text) {
            this.showToast('Please enter a task', 'warning');
            return;
        }

        const task = {
            id: Date.now(),
            text,
            summary: summaryInput?.value.trim() || '',
            completed: false,
            priority: prioritySelect?.value || 'medium',
            dueDate: dueDateInput?.value || '',
            createdAt: new Date().toISOString(),
            deleted: false,
        };

        this.tasks.push(task);
        this.saveTasks();
        this.render();
        this.showToast('✓ Task added successfully!', 'success');

        // Reset form
        taskInput.value = '';
        if (summaryInput) summaryInput.value = '';
        if (prioritySelect) prioritySelect.value = 'medium';
        if (dueDateInput) dueDateInput.value = '';
        taskInput.focus();
    }

    deleteTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.deleted = true;
            this.saveTasks();
            this.render();
            this.showToast('🗑️ Task moved to trash', 'success');
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();

            if (task.completed) {
                this.showToast('✓ Great! Task completed 🎉', 'success');
                this.checkAllCompleted();
            } else {
                this.showToast('Task marked as incomplete', 'info');
            }
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const newText = prompt('Edit task:', task.text);
        if (newText && newText.trim()) {
            task.text = newText.trim();
            this.saveTasks();
            this.render();
            this.showToast('✏️ Task updated', 'success');
        }
    }

    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed && !t.deleted).length;

        if (completedCount === 0) {
            this.showToast('No completed tasks to clear', 'warning');
            return;
        }

        if (!confirm(`Are you sure? This will delete ${completedCount} completed task(s).`)) {
            return;
        }

        this.tasks = this.tasks.map(t =>
            t.completed && !t.deleted ? { ...t, deleted: true } : t
        );
        this.saveTasks();
        this.render();
        this.showToast('🗑️ Completed tasks cleared', 'success');
    }

    getFilteredTasks() {
        let filtered = this.tasks;
        const today = new Date().toISOString().split('T')[0];

        // First filter by navigation type
        switch (this.currentNav) {
            case 'today': {
                filtered = filtered.filter(t => {
                    if (t.deleted) return false;
                    // Show if due date is today OR created today with no due date
                    if (t.dueDate === today) return true;
                    if (!t.dueDate) {
                        const createdDate = t.createdAt.split('T')[0];
                        return createdDate === today;
                    }
                    return false;
                });
                break;
            }
            case 'important':
                filtered = filtered.filter(t => t.priority === 'high' && !t.deleted);
                break;
            case 'trash':
                filtered = filtered.filter(t => t.deleted);
                break;
            default:
                filtered = filtered.filter(t => !t.deleted);
        }

        // Then apply status filter
        if (this.currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }

        // Finally apply search
        if (this.searchQuery) {
            filtered = filtered.filter(t =>
                t.text.toLowerCase().includes(this.searchQuery) ||
                (t.summary && t.summary.toLowerCase().includes(this.searchQuery))
            );
        }

        return filtered;
    }

    updateStats() {
        const allActiveTasks = this.tasks.filter(t => !t.deleted);
        const total = allActiveTasks.length;
        const completed = allActiveTasks.filter(t => t.completed).length;
        const active = total - completed;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        const totalTasksEl = document.getElementById('totalTasks');
        const completedTasksEl = document.getElementById('completedTasks');
        const activeTasksEl = document.getElementById('activeTasks');
        const progressPercentEl = document.getElementById('progressPercent');
        const progressIcon = document.getElementById('progressIcon');

        if (totalTasksEl) totalTasksEl.textContent = total;
        if (completedTasksEl) completedTasksEl.textContent = completed;
        if (activeTasksEl) activeTasksEl.textContent = active;
        if (progressPercentEl) progressPercentEl.textContent = `${percentage}%`;

        if (progressIcon) {
            progressIcon.textContent = percentage === 100 ? '✨' : '📊';
        }
    }

    checkAllCompleted() {
        const allActiveTasks = this.tasks.filter(t => !t.deleted);
        if (allActiveTasks.length > 0 && allActiveTasks.every(t => t.completed)) {
            this.createConfetti();
        }
    }

    render() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');

        if (!taskList) return;

        const filteredTasks = this.getFilteredTasks();

        taskList.innerHTML = '';

        if (filteredTasks.length === 0) {
            if (emptyState) emptyState.style.display = 'flex';
        } else {
            if (emptyState) emptyState.style.display = 'none';

            filteredTasks.forEach((task) => {
                const taskElement = this.createTaskElement(task);
                taskElement.draggable = true;
                taskElement.addEventListener('dragstart', (e) => this.handleDragStart(e, task));
                taskElement.addEventListener('dragend', (e) => this.handleDragEnd(e));
                taskElement.addEventListener('dragover', (e) => this.handleDragOver(e));
                taskElement.addEventListener('drop', (e) => this.handleDrop(e, task));
                taskElement.addEventListener('dragenter', (e) => this.handleDragEnter(e));
                taskElement.addEventListener('dragleave', (e) => this.handleDragLeave(e));

                taskList.appendChild(taskElement);
            });
        }

        this.updateStats();
    }

    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.taskId = task.id;

        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '';

        li.innerHTML = `
            <div class="drag-handle">⋮⋮</div>
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                aria-label="Mark task complete"
            >
            <div class="task-content">
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                ${task.summary ? `<span class="task-summary">${this.escapeHtml(task.summary)}</span>` : ''}
                <div class="task-meta">
                    <span class="task-priority ${task.priority}">
                        ${this.getPriorityIcon(task.priority)} ${task.priority}
                    </span>
                    ${task.dueDate ? `
                        <span class="task-due-date">
                            📅 ${dueDate}
                        </span>
                    ` : ''}
                </div>
            </div>
            <div class="task-actions">
                <button class="task-btn edit" aria-label="Edit task">✏️</button>
                <button class="task-btn delete" aria-label="Delete task">🗑️</button>
            </div>
        `;

        const checkbox = li.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => this.toggleTask(task.id));

        const editBtn = li.querySelector('.task-btn.edit');
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.editTask(task.id);
        });

        const deleteBtn = li.querySelector('.task-btn.delete');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteTask(task.id);
        });

        return li;
    }

    getPriorityIcon(priority) {
        const icons = {
            low: '🟢',
            medium: '🟡',
            high: '🔴',
        };
        return icons[priority] || '🟡';
    }

    handleDragStart(e, task) {
        this.draggedItem = task;
        e.dataTransfer.effectAllowed = 'move';
        const taskItem = e.target.closest('.task-item');
        if (taskItem) taskItem.classList.add('dragging');
    }

    handleDragEnd(e) {
        const taskItem = e.target.closest('.task-item');
        if (taskItem) taskItem.classList.remove('dragging');
        document.querySelectorAll('.task-item').forEach(item => {
            item.classList.remove('drag-over');
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    handleDragEnter(e) {
        const taskItem = e.target.closest('.task-item');
        if (taskItem) taskItem.classList.add('drag-over');
    }

    handleDragLeave(e) {
        const taskItem = e.target.closest('.task-item');
        if (taskItem) taskItem.classList.remove('drag-over');
    }

    handleDrop(e, targetTask) {
        e.preventDefault();
        const taskItem = e.target.closest('.task-item');
        if (taskItem) taskItem.classList.remove('drag-over');

        if (!this.draggedItem || this.draggedItem.id === targetTask.id) return;

        const draggedIndex = this.tasks.findIndex(t => t.id === this.draggedItem.id);
        const targetIndex = this.tasks.findIndex(t => t.id === targetTask.id);

        if (draggedIndex === -1 || targetIndex === -1) return;

        const [removed] = this.tasks.splice(draggedIndex, 1);
        this.tasks.splice(targetIndex, 0, removed);

        this.saveTasks();
        this.render();
        this.showToast('✓ Task reordered', 'success');
    }

    saveTasks() {
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(this.tasks));
    }

    loadTasks() {
        const saved = localStorage.getItem(CONFIG.STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.setAttribute('role', 'alert');

        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ',
        };

        toast.innerHTML = `
            <span>${icons[type]}</span>
            <span>${message}</span>
            <button class="toast-close" aria-label="Close notification">✕</button>
        `;

        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => this.removeToast(toast));

        container.appendChild(toast);

        setTimeout(() => this.removeToast(toast), 3000);
    }

    removeToast(toast) {
        toast.classList.add('exit');
        setTimeout(() => toast.remove(), 200);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    createConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 100;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = -10;
                this.vx = (Math.random() - 0.5) * 8;
                this.vy = Math.random() * 5 + 5;
                this.life = 1;
                this.decay = Math.random() * 0.015 + 0.015;
                this.color = ['#6366f1', '#818cf8', '#10b981', '#f59e0b', '#ef4444'][
                    Math.floor(Math.random() * 5)
                ];
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.vy += 0.2;
                this.life -= this.decay;
            }

            draw() {
                ctx.globalAlpha = this.life;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1;

            particles.forEach((p, index) => {
                p.update();
                p.draw();

                if (p.life <= 0) {
                    particles.splice(index, 1);
                }
            });

            if (particles.length > 0) {
                requestAnimationFrame(animate);
            } else {
                canvas.width = 0;
                canvas.height = 0;
            }
        };

        animate();
        this.showToast('🎉 All tasks completed! Amazing work!', 'success');
    }
}

// Initialize Application
let taskManager;

document.addEventListener('DOMContentLoaded', () => {
    taskManager = new TaskManager();
    window.taskManager = taskManager;

    window.addEventListener('resize', () => {
        const canvas = document.getElementById('confettiCanvas');
        if (canvas && canvas.width > 0) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + D for dark mode toggle
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        if (taskManager) taskManager.toggleTheme();
    }

    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.focus();
    }
});

// Handle visibility change
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && taskManager) {
        taskManager.updateGreeting();
    }
});

// Network status
window.addEventListener('online', () => {
    if (taskManager) {
        taskManager.showToast('You are online ✓', 'info');
    }
});

window.addEventListener('offline', () => {
    if (taskManager) {
        taskManager.showToast('You are offline - changes saved locally', 'warning');
    }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TaskManager;
}
