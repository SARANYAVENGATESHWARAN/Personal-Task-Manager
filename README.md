# Personal Task Manager

A modern web-based task management application designed to help individuals efficiently organize, track, and manage daily tasks. The system provides an intuitive interface for creating tasks, setting priorities, tracking progress, and improving productivity.

This application is built using **HTML, CSS, and JavaScript**, making it lightweight, fast, and easy to use without requiring any backend server.

---
## 🚀 Live Demo

🌐 View the application:
https://personalized-task-manager.netlify.app/

# Project Overview

The **Personal Task Manager** allows users to create, update, and manage tasks effectively. It includes features such as task creation, editing, deletion, priority management, filtering, and progress tracking. Task data is stored using the **LocalStorage API**, allowing the application to preserve data across browser sessions.

This project demonstrates core concepts of **frontend development, user interface design, and client-side data storage**.

---

# Features

## Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Organize tasks with priorities

## Task Prioritization
Users can assign priority levels to tasks:
- High Priority
- Medium Priority
- Low Priority

## Task Filtering
Tasks can be filtered based on their status:
- All Tasks
- Completed Tasks
- Pending Tasks

## Search Functionality
Users can search tasks using keywords to quickly find specific tasks.

## Deadline Tracking
Tasks can include due dates to help users stay on schedule.

## Progress Tracking
The application displays:
- Total number of tasks
- Completed tasks
- Pending tasks
- Overall progress

## Theme Support
- Light Mode
- Dark Mode

## Local Storage
All tasks are stored locally using **LocalStorage**, ensuring data persistence even after refreshing the browser.

---

# Technology Stack

| Technology | Purpose |
|------------|--------|
| HTML5 | Structure of the application |
| CSS3 | Styling and layout |
| JavaScript (ES6) | Application logic |
| LocalStorage API | Data persistence |
| Flatpickr | Date and time selection |
| Google Fonts | Typography |

---

# System Architecture

The application follows a **client-side architecture** where all operations run directly in the browser.

Main components include:

- **User Interface Layer** – Built with HTML and CSS.
- **Application Logic Layer** – Implemented using JavaScript for task management and dynamic updates.
- **Storage Layer** – Uses LocalStorage to store and retrieve tasks.

---

# Project Structure

```
Personal-Task-Manager/
│
├── index.html
│   Main interface of the application
│
├── style.css
│   Styling and layout design
│
├── script.js
│   Core application logic
│
└── README.md
    Project documentation
```

---

# Installation and Usage

## 1. Clone the Repository

```
git clone https://github.com/your-username/personal-task-manager.git
```

## 2. Navigate to the Project Directory

```
cd personal-task-manager
```

## 3. Run the Application

Open the **index.html** file in any modern web browser.

No server setup or installation is required.

---

# Application Workflow

1. The user enters a new task in the task input form.
2. Task details are saved in the browser using LocalStorage.
3. JavaScript dynamically renders the task list.
4. Users can update task status, edit details, or delete tasks.
5. Progress statistics update automatically when tasks are completed.

---

# Future Enhancements

Possible improvements for future development include:

- User authentication system
- Cloud database integration
- Task categories and tags
- Drag-and-drop task organization
- Email or push notifications
- Mobile application version
- Team collaboration features

---

# Learning Outcomes

This project demonstrates the following technical skills:

- Frontend web development
- JavaScript programming
- DOM manipulation
- Client-side data storage
- Responsive user interface design
- Basic application architecture

---
