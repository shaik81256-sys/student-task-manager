# Student Task Manager

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

## Features

- Add new tasks.
- View all tasks.
- Update task completion status.
- Delete tasks.
- Organize tasks by courses.
- View tasks on the Calendar page.
- Store task information in MongoDB.
- Responsive user interface.

## Technologies Used

**Frontend:** React.js, JavaScript, HTML, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB

**Tools:** VS Code, Git, npm

## Project Structure

- `client/` – React frontend
- `server/` – Node.js and Express backend
- `README.md` – Project documentation

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-task-manager
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder and configure your MongoDB connection string and server port.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## Project Objective

The objective of this project is to simplify student task management by providing an easy-to-use interface for creating, tracking, updating, and deleting academic tasks.

## Application Screenshots

### 1. My Tasks
![My Tasks](screenshots/task-manager.png)

### 2. Courses
![Courses](screenshots/courses.png)

### 3. Calendar
![Calendar](screenshots/calendar.png)
## AI-Assisted Development (Code0)

Code0 was used as an AI-assisted development tool during the development of this project.

### Development Activities

1. **Frontend Development:** Used Code0 assistance to build React components and organize the user interface.
2. **Backend Development:** Used Code0 assistance to develop Node.js and Express.js API routes.
3. **Database Integration:** Used Code0 assistance while connecting MongoDB and implementing task storage.
4. **Debugging:** Used Code0 assistance to identify and resolve development errors.
5. **UI Improvements:** Used Code0 assistance to improve CSS styling and application layout.

### Independent Verification

I tested the main application workflows, including creating, viewing, updating, and deleting tasks. I also checked that task data remains available after refreshing the application.