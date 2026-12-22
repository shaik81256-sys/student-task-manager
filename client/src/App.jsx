
import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activePage, setActivePage] = useState('tasks');
  const [selectedCourse, setSelectedCourse] = useState('');

  const courses = [
    { name: 'Java Programming', category: 'Programming', icon: '☕' },
    { name: 'Python Programming', category: 'Programming', icon: '🐍' },
    { name: 'Database Management', category: 'Database', icon: '🗄️' },
    { name: 'Web Development', category: 'Development', icon: '🌐' },
    { name: 'Machine Learning', category: 'AI & ML', icon: '🤖' },
    { name: 'Data Structures', category: 'Programming', icon: '📚' }
  ];

  const completedCount = useMemo(
    () => tasks.filter(task => task.completed).length,
    [tasks]
  );

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Could not load tasks.');
        }

        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();

    const title = newTask.trim();

    if (!title) {
      setError('Please enter a task name.');
      return;
    }

    try {
      setError('');

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title,
          course: selectedCourse || 'Personal',
          completed: false
        })
      });

      if (!response.ok) {
        throw new Error('Could not add task.');
      }

      const savedTask = await response.json();

      setTasks(current => [savedTask, ...current]);
      setNewTask('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(taskId, completed) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          completed: !completed
        })
      });

      if (!response.ok) {
        throw new Error('Could not update task.');
      }

      const updatedTask = await response.json();

      setTasks(current =>
        current.map(task =>
          task._id === taskId ? updatedTask : task
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(taskId) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Could not delete task.');
      }

      setTasks(current =>
        current.filter(task => task._id !== taskId)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  function openPage(page) {
    setActivePage(page);
    setError('');
  }

  return (
    <main className="app-shell">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <button
          className="brand"
          type="button"
          onClick={() => openPage('tasks')}
        >
          <span className="brand-mark">S</span>
          <span>studyspace</span>
        </button>

        <p className="nav-label">WORKSPACE</p>

        <nav aria-label="Main navigation">

          <button
            type="button"
            className={`nav-item ${
              activePage === 'tasks' ? 'active' : ''
            }`}
            onClick={() => openPage('tasks')}
          >
            ▦ My tasks
          </button>

          <button
            type="button"
            className={`nav-item ${
              activePage === 'courses' ? 'active' : ''
            }`}
            onClick={() => openPage('courses')}
          >
            ▤ Courses
          </button>

          <button
            type="button"
            className={`nav-item ${
              activePage === 'calendar' ? 'active' : ''
            }`}
            onClick={() => openPage('calendar')}
          >
            ▣ Calendar
          </button>

        </nav>

        <div className="sidebar-note">
          <span className="note-icon">✦</span>
          <p>
            Small steps add up. Keep showing up for yourself.
          </p>
        </div>

        <div className="profile">
          <div className="avatar">JS</div>

          <div>
            <strong>Student</strong>
            <span>My workspace</span>
          </div>

          <span className="profile-menu">···</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <section className="main-panel">

        <header className="topbar">
          <span>Student Task Manager</span>
        </header>

        <div className="content">

          {/* TASKS PAGE */}
          {activePage === 'tasks' && (
            <>
              <div className="greeting">
                <div>
                  <p className="eyebrow">YOUR STUDY SPACE</p>
                  <h1>Welcome back! ☀️</h1>
                  <p className="subtitle">
                    A little progress today goes a long way.
                  </p>
                </div>
              </div>

              <div className="stats-grid">

                <article className="stat-card">
                  <span className="stat-icon lavender">▦</span>
                  <div>
                    <span className="stat-label">Total tasks</span>
                    <strong>{tasks.length}</strong>
                  </div>
                </article>

                <article className="stat-card">
                  <span className="stat-icon peach">◷</span>
                  <div>
                    <span className="stat-label">To do</span>
                    <strong>
                      {tasks.length - completedCount}
                    </strong>
                  </div>
                </article>

                <article className="stat-card">
                  <span className="stat-icon mint">✓</span>
                  <div>
                    <span className="stat-label">Completed</span>
                    <strong>{completedCount}</strong>
                  </div>
                </article>

              </div>

              <section className="tasks-section">

                <div className="section-heading">
                  <div>
                    <h2>Your tasks</h2>
                    <p>Keep your focus on what matters.</p>
                  </div>
                </div>

                <form className="add-task" onSubmit={addTask}>
                  <span>＋</span>

                  <input
                    aria-label="New task"
                    value={newTask}
                    onChange={event =>
                      setNewTask(event.target.value)
                    }
                    placeholder="Add a task to get started..."
                  />

                  <select
                    aria-label="Select course"
                    value={selectedCourse}
                    onChange={event =>
                      setSelectedCourse(event.target.value)
                    }
                  >
                    <option value="">Personal</option>

                    {courses.map(course => (
                      <option
                        key={course.name}
                        value={course.name}
                      >
                        {course.name}
                      </option>
                    ))}
                  </select>

                  <button type="submit">Add task</button>
                </form>

                {error && (
                  <p className="error-message" role="alert">
                    {error}
                  </p>
                )}

                <div className="task-list">

                  {loading ? (
                    <p>Loading tasks...</p>
                  ) : (
                    tasks.map(task => (
                      <article
                        className={`task-row ${
                          task.completed ? 'completed' : ''
                        }`}
                        key={task._id}
                      >
                        <button
                          className="task-check"
                          type="button"
                          aria-label="Toggle completion"
                          onClick={() =>
                            toggleTask(task._id, task.completed)
                          }
                        >
                          {task.completed ? '✓' : ''}
                        </button>

                        <div className="task-copy">
                          <strong>{task.title}</strong>
                          <span>{task.course || 'Personal'}</span>
                        </div>

                        <span className="due-date">
                          {task.dueDate
                            ? new Date(
                                task.dueDate
                              ).toLocaleDateString()
                            : 'No due date'}
                        </span>

                        <button
                          className="more-button"
                          type="button"
                          onClick={() => deleteTask(task._id)}
                        >
                          Delete
                        </button>
                      </article>
                    ))
                  )}

                  {!loading && tasks.length === 0 && (
                    <p className="empty-state">
                      No tasks yet. Add your first task!
                    </p>
                  )}

                </div>
              </section>
            </>
          )}

          {/* COURSES PAGE */}
          {activePage === 'courses' && (
            <section className="tasks-section">

              <p className="eyebrow">YOUR LEARNING SPACE</p>

              <h1>My Courses 📚</h1>

              <p className="subtitle">
                Select a course to view your selection.
              </p>

              <div className="courses-grid">

                {courses.map(course => (
                  <button
                    type="button"
                    key={course.name}
                    className={`course-card ${
                      selectedCourse === course.name
                        ? 'selected'
                        : ''
                    }`}
                    onClick={() =>
                      setSelectedCourse(
                        selectedCourse === course.name
                          ? ''
                          : course.name
                      )
                    }
                  >
                    <span className="course-icon">
                      {course.icon}
                    </span>

                    <h2>{course.name}</h2>

                    <p>{course.category}</p>

                    <span className="course-status">
                      {selectedCourse === course.name
                        ? '✓ Selected'
                        : 'Select course'}
                    </span>
                  </button>
                ))}

              </div>

              {selectedCourse && (
                <p className="selection-message">
                  Selected course: <strong>{selectedCourse}</strong>
                </p>
              )}

            </section>
          )}

          {/* CALENDAR PAGE */}
          {activePage === 'calendar' && (
            <section className="tasks-section">

              <p className="eyebrow">PLAN YOUR WORK</p>

              <h1>My Calendar 📅</h1>

              <p className="subtitle">
                Review your tasks and completed work.
              </p>

              {error && (
                <p className="error-message" role="alert">
                  {error}
                </p>
              )}

              <div className="task-list">

                {loading ? (
                  <p>Loading tasks...</p>
                ) : tasks.length === 0 ? (
                  <p className="empty-state">
                    No tasks scheduled yet.
                  </p>
                ) : (
                  tasks.map(task => (
                    <article
                      className="task-row"
                      key={task._id}
                    >
                      <div className="task-copy">
                        <strong>{task.title}</strong>
                        <span>
                          {task.dueDate
                            ? new Date(
                                task.dueDate
                              ).toLocaleDateString()
                            : 'No due date'}
                        </span>
                      </div>

                      <span className="due-date">
                        {task.completed
                          ? 'Completed'
                          : 'Pending'}
                      </span>
                    </article>
                  ))
                )}

              </div>
            </section>
          )}

          <footer className="page-footer">
            One task at a time. You’ve got this ✦
          </footer>

        </div>
      </section>
    </main>
  );
}

export default App;
