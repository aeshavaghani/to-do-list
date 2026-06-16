# TaskFlow - Modern Todo List Application

A premium, fully responsive Todo List web application built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies—just pure, modern web technologies.

## 🎯 Features

### Core Functionality
- ✅ **Add/Edit/Delete Tasks** - Full CRUD operations for task management
- ✅ **Mark as Completed** - Track task completion with visual feedback
- ✅ **Drag & Drop Reordering** - Intuitive task reorganization using HTML5 Drag and Drop API
- ✅ **Task Priorities** - Low, Medium, High priority levels with visual indicators
- ✅ **Due Dates** - Set deadlines for tasks with calendar picker
- ✅ **Real-time Search** - Instantly search through tasks as you type
- ✅ **Smart Filtering** - Filter by All, Active, or Completed tasks
- ✅ **Clear Completed** - Bulk remove all completed tasks with confirmation

### UI/UX Features
- 🌙 **Light/Dark Mode** - Smooth theme toggle with localStorage persistence
- 📊 **Live Statistics** - Display total, completed, and active task counts
- 📈 **Progress Bar** - Visual representation of task completion percentage
- 🎨 **Glassmorphism Design** - Modern, premium SaaS-style interface
- 🎉 **Confetti Animation** - Celebratory effect when all tasks are completed
- 🔔 **Toast Notifications** - Non-intrusive feedback for all actions
- 📭 **Empty State** - Beautiful illustration when no tasks exist
- ✨ **Smooth Animations** - Professional micro-interactions throughout

## 📱 Responsive Design

Optimized for all screen sizes:
- **320px** - Small mobile phones
- **375px** - Standard mobile phones  
- **425px** - Large mobile phones
- **768px** - Tablets
- **1024px** - Large tablets and small desktops
- **1440px** - Desktop monitors
- **1920px** - Full HD displays
- **3840px** - 4K ultra-wide displays

Features:
- Mobile-first CSS approach
- CSS Grid and Flexbox layouts
- Fluid spacing and typography
- No horizontal scrolling
- Adaptive layouts for all orientations
- Touch-friendly interface elements

#### Filtering & Searching
- Use the filter buttons to show All, Active, or Completed tasks
- Type in the search box to find specific tasks in real-time
- Filters work together with search

#### Other Features
- Click 🌙/☀️ to toggle between Light and Dark modes
- Click "Clear Completed" to remove all finished tasks
- View statistics in the dashboard at the top
- Watch the progress bar update as you complete tasks

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#6366f1) - Main actions and highlights
- **Success**: Emerald (#10b981) - Low priority indicator
- **Warning**: Amber (#f59e0b) - Medium priority indicator
- **Danger**: Red (#ef4444) - High priority indicator
- **Background**: Adaptive light/dark backgrounds
- **Text**: High contrast for readability

### Typography
- **Font**: System font stack for optimal performance
- **Sizes**: Fluid scaling using CSS clamp() for responsive sizing
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Spacing System
- Consistent 8px-based spacing scale (0.5rem increments)
- Used throughout for padding, margins, and gaps
- Ensures visual harmony and alignment

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Smooth hover states and active feedback
- **Inputs**: Focus states with accent color highlights
- **Task Items**: Glassmorphic design with hover effects

## 💾 Data Persistence

All data is automatically saved to the browser's localStorage:
- **Tasks**: Saved after any modification
- **Theme Preference**: Remembered on next visit
- **No Backend Required**: Everything works locally in the browser

### Storage Keys
- `taskflow_tasks` - All task data (JSON array)
- `taskflow_theme` - Theme preference (light/dark)

## ⌨️ Keyboard Shortcuts

- **Enter** - Add new task (in task input field)
- **Ctrl/Cmd + K** - Focus search input
- **Ctrl/Cmd + Shift + D** - Toggle dark mode
- **Tab** - Navigate between interactive elements
- **Shift + Tab** - Navigate backwards
- 
## 📝 Browser Support

- Modern browsers (ES6 support required)
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS 12+, Android 5+)

## 🎯 Advanced Features

# Confetti Animation

# Drag & Drop

# Toast Notifications

## 🚫 Known Limitations

- No backend sync (local storage only)
- No recurring tasks
- No subtasks
- No task categories/tags
- No reminders or notifications
- Drag & drop has limited touch support on some older devices
- Confetti animation may impact performance on very slow devices


## 📄 License

Free to use, modify, and distribute for personal and commercial projects.

## 🙏 Credits

Built with modern web standards and best practices:
- HTML5 semantic elements
- CSS3 with custom properties
- Vanilla JavaScript (ES6+)
- Accessibility standards (WCAG 2.1)
- Mobile-first responsive design

---

**TaskFlow** - Stay productive, stay organized. ✓
~AESHA V
