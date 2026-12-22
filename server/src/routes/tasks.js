
import { Router } from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

const router = Router();

// GET: Retrieve all tasks
router.get('/', async (_request, response) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    response.status(200).json(tasks);
  } catch (error) {
    console.error('Failed to retrieve tasks:', error);
    response.status(503).json({ error: 'Task storage is unavailable.' });
  }
});

// POST: Create a new task
router.post('/', async (request, response) => {
  const { title, course, dueDate, completed } = request.body ?? {};

  if (typeof title !== 'string' || !title.trim()) {
    return response.status(400).json({ error: 'title must be a non-empty string.' });
  }

  if (course !== undefined && typeof course !== 'string') {
    return response.status(400).json({ error: 'course must be a string.' });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return response.status(400).json({ error: 'completed must be a boolean.' });
  }

  const parsedDueDate =
    dueDate === undefined || dueDate === null || dueDate === ''
      ? null
      : new Date(dueDate);

  if (
    parsedDueDate !== null &&
    (typeof dueDate !== 'string' || Number.isNaN(parsedDueDate.getTime()))
  ) {
    return response.status(400).json({ error: 'dueDate must be a valid date string.' });
  }

  try {
    const task = await Task.create({
      title: title.trim(),
      course: course?.trim() ?? '',
      dueDate: parsedDueDate,
      completed: completed ?? false,
    });

    response.status(201).json(task);
  } catch (error) {
    console.error('Failed to create task:', error);
    response.status(503).json({ error: 'Task storage is unavailable.' });
  }
});

// PUT: Update an existing task
router.put('/:id', async (request, response) => {
  const { id } = request.params;

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ error: 'Invalid task ID.' });
  }

  const { title, course, dueDate, completed } = request.body ?? {};
  const updates = {};

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return response.status(400).json({ error: 'title must be a non-empty string.' });
    }
    updates.title = title.trim();
  }

  if (course !== undefined) {
    if (typeof course !== 'string') {
      return response.status(400).json({ error: 'course must be a string.' });
    }
    updates.course = course.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return response.status(400).json({ error: 'completed must be a boolean.' });
    }
    updates.completed = completed;
  }

  if (dueDate !== undefined) {
    if (dueDate === null || dueDate === '') {
      updates.dueDate = null;
    } else {
      const parsedDueDate = new Date(dueDate);

      if (typeof dueDate !== 'string' || Number.isNaN(parsedDueDate.getTime())) {
        return response.status(400).json({ error: 'dueDate must be a valid date string.' });
      }

      updates.dueDate = parsedDueDate;
    }
  }

  if (Object.keys(updates).length === 0) {
    return response.status(400).json({ error: 'Provide at least one field to update.' });
  }

  try {
    const task = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return response.status(404).json({ error: 'Task not found.' });
    }

    response.status(200).json(task);
  } catch (error) {
    console.error('Failed to update task:', error);
    response.status(503).json({ error: 'Task storage is unavailable.' });
  }
});

// DELETE: Remove a task
router.delete('/:id', async (request, response) => {
  const { id } = request.params;

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ error: 'Invalid task ID.' });
  }

  try {
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return response.status(404).json({ error: 'Task not found.' });
    }

    response.status(200).json({
      message: 'Task deleted successfully.',
      task,
    });
  } catch (error) {
    console.error('Failed to delete task:', error);
    response.status(503).json({ error: 'Task storage is unavailable.' });
  }
});

export default router;
