# TaskFlow - Professional Task Manager

A modern and responsive Task Manager built using HTML, CSS, and JavaScript.

🌐 **Live Demo:**  
https://personalized-task-manager.netlify.app/

---

## ✨ Features

- Add, Edit, Delete Tasks
- Mark Tasks as Complete
- High / Medium / Low Priority
- Search & Filter Tasks
- Due Date with AM/PM Time Picker
- Dark / Light Mode Toggle
- Progress Tracking Bar
- Deadline Reminders
- Export Tasks (JSON)
- Auto Save using LocalStorage
- Fully Responsive Design

---

## 🛠️ Technologies Used

- HTML5  
- CSS3  
- JavaScript (ES6)  
- Flatpickr (Date/Time Picker)  
- Google Fonts  
- LocalStorage  
- Netlify (Deployment)

---

## 📁 Project Structure

TaskFlow/

│── index.html  
│── style.css  
│── script.js  
│── README.md  

---

## 💻 Run Locally

1. Download the project  
2. Open `index.html` in your browser  

Or use Live Server in VS Code.

---

## 🌐 Deployment

Deployed using **Netlify**  
Live URL:  
https://personalized-task-manager.netlify.app/

---

## 📊 Task Data Structure

```json
{
  "id": "123",
  "title": "Complete Project",
  "description": "Finish task manager",
  "dueDate": "2024-01-15T14:30:00.000Z",
  "priority": "high",
  "completed": false
}
