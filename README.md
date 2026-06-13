# TaskFlow

TaskFlow is a modern, responsive task management application built using **React**, **Vite**, **TypeScript**, **Zustand** (for state management), and **Tailwind CSS**. 

## Features
- Add and delete tasks.
- Track task progress dynamically with a visual progress bar.
- Filter tasks by status (All, Pending, Done).
- Set and badge tasks by priority (Low, Medium, High).
- Automatic persistence of tasks in browser local storage.

---

## 🐋 Running via Docker (No local dependencies required)
You can run this project in a containerized environment without needing to install Node.js or any project dependencies on your machine.

### 1. Build the Docker Image
From the project root directory, run:
```bash
docker build -t taskflow .
```

### 2. Run the Container
Run the built image, mapping port `8080` on your host machine to port `80` in the container:
```bash
docker run -d -p 8080:80 --name taskflow-app taskflow
```

### 3. Open the App
Navigate to **[http://localhost:8080/](http://localhost:8080/)** in your browser.

---

## 🛠️ Running Locally (Development Mode)
If you prefer running the application in a local development environment, follow these steps:

### Prerequisites
- Node.js (v18 or above recommended)
- npm

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Access the Application
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

---

## 🔒 Environment Variables
This application operates completely on the client-side, using `localStorage` through Zustand to persist all state. As a result:
- **No environment variables** or external API keys (such as Supabase credentials) are required to build or run the project.
- It runs fully standalone out-of-the-box.
