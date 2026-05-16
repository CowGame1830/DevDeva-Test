const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const TASKS_FILE = path.join(__dirname, '../data/tasks.json');

const getTasks = () => JSON.parse(fs.readFileSync(TASKS_FILE, 'utf8'));
const saveTasks = (tasks) => fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));

router.get('/', (req, res) => {
  let { search, priority, status, page = 1, limit = 6 } = req.query;
  let tasks = getTasks();

  if (search) {
    tasks = tasks.filter(t => 
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.priority.toLowerCase().includes(search.toLowerCase()) ||
      t.status.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (priority && priority !== 'All Priorities') {
    tasks = tasks.filter(t => t.priority === priority);
  }

  if (status && status !== 'All') {
    tasks = tasks.filter(t => t.status === status);
  }

  const total = tasks.length;
  const startIndex = (page - 1) * limit;
  const paginatedTasks = tasks.slice(startIndex, startIndex + parseInt(limit));

  res.json({
    tasks: paginatedTasks,
    total,
    page: parseInt(page),
    totalPages: Math.ceil(total / limit)
  });
});

router.post('/', (req, res) => {
  const tasks = getTasks();
  const newTask = { id: uuidv4(), ...req.body };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...req.body };
    saveTasks(tasks);
    res.json(tasks[index]);
  } else {
    res.status(404).send('Task not found');
  }
});

router.delete('/:id', (req, res) => {
  let tasks = getTasks();
  tasks = tasks.filter(t => t.id !== req.params.id);
  saveTasks(tasks);
  res.status(204).send();
});

module.exports = router;
