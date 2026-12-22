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