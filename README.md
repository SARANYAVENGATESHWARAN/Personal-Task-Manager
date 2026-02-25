# TaskFlow - Professional Task Manager

A modern, responsive task management application built with vanilla JavaScript, HTML, and CSS. Features include dark/light mode toggle, AM/PM time picker with calendar, priority levels, task filtering, and local storage persistence.

![TaskFlow Screenshot](https://via.placeholder.com/800x400/1e293b/3b82f6?text=TaskFlow+Task+Manager)

---

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create tasks with title, description, due date, and priority
- ✅ **Edit Tasks** - Modify task details via a modal popup
- ✅ **Delete Tasks** - Remove tasks with confirmation dialog
- ✅ **Complete Tasks** - Mark tasks as complete/incomplete with checkbox
- ✅ **Priority Levels** - High, Medium, and Low priority options

### Advanced Features
- 🔍 **Search** - Real-time task search by title or description
- 📊 **Filters** - View All, Pending, Completed, Due Today, or Overdue tasks
- 📅 **AM/PM Time Picker** - Visual calendar with 12-hour time format
- 🌙 **Dark/Light Mode** - Toggle between dark and light themes
- 💾 **Auto-Save** - All data saved to browser's localStorage
- 📤 **Export Tasks** - Download tasks as JSON file
- 🗑️ **Clear Completed** - Bulk delete completed tasks
- 📈 **Progress Tracking** - Visual progress bar showing completion percentage
- ⏰ **Deadline Reminders** - Notifications for tasks due within 24 hours

### User Interface
- 🎨 **Modern Dark Theme** - Professional dark color palette
- ☀️ **Light Mode** - Clean light theme option
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- ⚡ **Smooth Animations** - Fluid transitions and hover effects
- 🔔 **Toast Notifications** - User feedback for all actions

---

## 🚀 Live Demo

**Deploy your own:** [Follow Deployment Guide](#-deployment)

---

## 📁 Project Structure
TaskFlow/ ├── index.html # Main HTML structure ├── style.css # Complete styling (Dark/Light themes) ├── script.js # All JavaScript functionality └── README.md # Project documentation


Copy code

---

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript (ES6+)** - Object-oriented JavaScript
- **Flatpickr** - Date/time picker library
- **Google Fonts** - Inter font family
- **LocalStorage** - Data persistence

---

## 📦 Dependencies

No installation required! All dependencies load via CDN:

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Flatpickr for Date/Time Picker -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
<script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
💻 How to Run Locally
Method 1: Direct Open

Copy code
1. Open the TaskFlow folder
2. Double-click index.html
3. Opens in your default browser
Method 2: VS Code Live Server

Copy code
1. Open folder in VS Code
2. Install "Live Server" extension
3. Right-click index.html
4. Select "Open with Live Server"
Method 3: Python Server
bash

Copy code
# Navigate to project folder
cd TaskFlow

# Start Python server
python -m http.server 8000

# Open browser to
http://localhost:8000
🌐 Deployment
Deploy to Netlify (Recommended)
Go to Netlify
Sign up with GitHub
Drag & drop your TaskFlow folder
Your site is live instantly!
URL Format: https://your-name.netlify.app

Deploy to GitHub Pages
Create GitHub repository
Upload all 3 files
Go to Settings → Pages
Enable GitHub Pages
Your site: https://yourusername.github.io/repo-name/
Deploy to Vercel
Go to Vercel
Sign up with GitHub
Import your repository
Deploy with one click
📱 Browser Support
Browser

Version

Status

Chrome

80+

✅ Full Support

Firefox

75+

✅ Full Support

Safari

13+

✅ Full Support

Edge

80+

✅ Full Support

Opera

67+

✅ Full Support

🎯 Usage Guide
Adding a Task
Enter Task Title (required)
Select Due Date & Time using the calendar picker (required)
Choose Priority (Low/Medium/High)
Add optional Description
Click "Add Task"
Managing Tasks
Action

How To

Mark Complete

Click checkbox on task card

Edit Task

Click "Edit" button

Delete Task

Click "Delete" button + confirm

Search

Type in search bar

Filter

Click filter buttons or sidebar items

Theme Toggle
Click "Dark Mode" button in header
Theme preference saves automatically
Persists across browser sessions
Understanding Status
Status

Color

Meaning

🟢 On Track

Green

More than 24 hours until due

🟡 Due Soon

Yellow

Within 24 hours

🔴 Overdue

Red

Past due date

🔧 Customization
Change Colors
Edit :root variables in style.css:

css

Copy code
:root {
    --accent-primary: #3b82f6;  /* Change blue color */
    --accent-success: #10b981;  /* Change green color */
    --accent-warning: #f59e0b;  /* Change yellow color */
    --accent-danger: #ef4444;   /* Change red color */
}
Add More Features
javascript

Copy code
// In script.js, extend the TaskManager class:

// Add categories
addCategoryFeature() {
    this.tasks.forEach(task => {
        task.category = 'work' | 'personal' | 'shopping';
    });
}

// Add subtasks
addSubtasksFeature() {
    // Add subtasks array to task object
    task.subtasks = [{ text: '', completed: false }];
}

// Add reminders
addReminderFeature() {
    // Custom reminder times
    task.reminderTime = new Date();
}
📊 Data Structure
json

Copy code
{
    "id": "abc123",
    "title": "Complete Project",
    "description": "Finish the task manager project",
    "dueDate": "2024-01-15T14:30:00.000Z",
    "priority": "high",
    "completed": false,
    "createdAt": "2024-01-10T10:00:00.000Z",
    "completedAt": null,
    "reminderShown": false
}
🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Flatpickr - Date/time picker library
Google Fonts - Inter font
Netlify - Free hosting
Font Awesome - Icons
📧 Contact
Project Link: https://github.com/yourusername/taskflow

⭐ Show Your Support
If you found this project helpful, please give it a ⭐️ on GitHub!

Made with ❤️ by [Your Name]


Copy code

---

## 📁 Save as README.md

Create a file named `README.md` in your project folder and paste the code above.

---

## 📂 Final Project Structure
📁 TaskFlow/ ├── index.html # Main HTML ├── style.css # CSS styles ├── script.js # JavaScript logic └── README.md # Documentation


Copy code

---

## 🎉 Your Project is Complete!

**Ready to deploy and share!** 🚀

https://personalized-task-manager.netlify.app/ i deployed this project as per give me a complete readme.md

Copy message
Edit message


Thought for a moment
Your Project

markdown

Copy code
# TaskFlow - Professional Task Manager

![TaskFlow](https://personalized-task-manager.netlify.app/)

A modern, responsive task management application built with vanilla JavaScript, HTML, and CSS. Features include dark/light mode toggle, AM/PM time picker with calendar, priority levels, task filtering, search functionality, and local storage persistence.

---

## ✨ Live Demo

**🌐 Live Website:** [https://personalized-task-manager.netlify.app/](https://personalized-task-manager.netlify.app/)

---

## 🚀 Features

### Core Functionality
- ✅ **Add Tasks** - Create tasks with title, description, due date, and priority
- ✅ **Edit Tasks** - Modify task details via a modal popup
- ✅ **Delete Tasks** - Remove tasks with confirmation dialog
- ✅ **Complete Tasks** - Mark tasks as complete/incomplete with checkbox
- ✅ **Priority Levels** - High, Medium, and Low priority options

### Advanced Features
- 🔍 **Search** - Real-time task search by title or description
- 📊 **Filters** - View All, Pending, Completed, Due Today, or Overdue tasks
- 📅 **AM/PM Time Picker** - Visual calendar with 12-hour time format
- 🌙 **Dark/Light Mode** - Toggle between dark and light themes
- 💾 **Auto-Save** - All data saved to browser's localStorage
- 📤 **Export Tasks** - Download tasks as JSON file
- 🗑️ **Clear Completed** - Bulk delete completed tasks
- 📈 **Progress Tracking** - Visual progress bar showing completion percentage
- ⏰ **Deadline Reminders** - Notifications for tasks due within 24 hours

### User Interface
- 🎨 **Modern Dark Theme** - Professional dark color palette
- ☀️ **Light Mode** - Clean light theme option
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- ⚡ **Smooth Animations** - Fluid transitions and hover effects
- 🔔 **Toast Notifications** - User feedback for all actions

---

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript (ES6+)** - Object-oriented JavaScript
- **Flatpickr** - Date/time picker library
- **Google Fonts** - Inter font family
- **LocalStorage** - Data persistence
- **Netlify** - Free hosting platform

---

## 📁 Project Structure
TaskFlow/ ├── index.html # Main HTML structure ├── style.css # Complete styling (Dark/Light themes) ├── script.js # All JavaScript functionality └── README.md # Project documentation


Copy code

---

## 💻 How to Run Locally

### Method 1: Direct Open
Open the TaskFlow folder
Double-click index.html
Opens in your default browser

Copy code

### Method 2: VS Code Live Server
Open folder in VS Code
Install "Live Server" extension
Right-click index.html
Select "Open with Live Server"

Copy code

### Method 3: Python Server
```bash
# Navigate to project folder
cd TaskFlow

# Start Python server
python -m http.server 8000

# Open browser to
http://localhost:8000
🌐 Deployment
This project is deployed using Netlify.

Deploy to Netlify (Recommended)
Go to Netlify
Sign up with GitHub
Drag & drop your TaskFlow folder
Your site is live instantly!
Live URL: https://personalized-task-manager.netlify.app/

📱 Browser Support
Browser

Version

Status

Chrome

80+

✅ Full Support

Firefox

75+

✅ Full Support

Safari

13+

✅ Full Support

Edge

80+

✅ Full Support

Opera

67+

✅ Full Support

🎯 Usage Guide
Adding a Task
Enter Task Title (required)
Select Due Date & Time using the calendar picker (required)
Choose Priority (Low/Medium/High)
Add optional Description
Click "Add Task"
Managing Tasks
Action

How To

Mark Complete

Click checkbox on task card

Edit Task

Click "Edit" button

Delete Task

Click "Delete" button + confirm

Search

Type in search bar

Filter

Click filter buttons or sidebar items

Toggle Theme

Click Dark Mode button in header

Understanding Status Indicators
Status

Color

Meaning

🟢 On Track

Green

More than 24 hours until due

🟡 Due Soon

Yellow

Within 24 hours

🔴 Overdue

Red

Past due date

Priority Levels
Priority

Badge Color

Description

🔴 High

Red

Urgent tasks

🟡 Medium

Yellow

Normal priority

🟢 Low

Green

Can wait

🔧 Customization
Change Colors
Edit :root variables in style.css:

css

Copy code
:root {
    --accent-primary: #3b82f6;  /* Change main blue color */
    --accent-success: #10b981;  /* Change green color */
    --accent-warning: #f59e0b;  /* Change yellow color */
    --accent-danger: #ef4444;   /* Change red color */
}
Change Background
css

Copy code
/* In style.css */
body {
    /* Dark theme gradient */
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}

/* Light theme */
body.light-mode {
    background: #f8fafc;
}
📊 Data Structure
json

Copy code
{
    "id": "abc123xyz",
    "title": "Complete Project",
    "description": "Finish the task manager project",
    "dueDate": "2024-01-15T14:30:00.000Z",
    "priority": "high",
    "completed": false,
    "createdAt": "2024-01-10T10:00:00.000Z",
    "completedAt": null,
    "reminderShown": false
}
🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
📝 License
This project is licensed under the MIT License.

🙏 Acknowledgments
Flatpickr - Date/time picker library
Google Fonts - Inter font
Netlify - Free hosting
Font Awesome - Icons
📧 Contact
Live Website: https://personalized-task-manager.netlify.app/
