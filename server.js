const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Tasks storage
let tasks = [];
let nextId = 1;

// Sample tasks
tasks.push({ id: nextId++, title: "Complete Internship Project", description: "Finish all 4 tasks", priority: "high", completed: false, createdAt: new Date().toISOString() });
tasks.push({ id: nextId++, title: "Learn React", description: "Complete React tutorial", priority: "medium", completed: false, createdAt: new Date().toISOString() });
tasks.push({ id: nextId++, title: "Update Portfolio", description: "Add new projects", priority: "low", completed: true, createdAt: new Date().toISOString() });

// Get all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// Create task
app.post('/api/tasks', (req, res) => {
    const { title, description, priority } = req.body;
    const newTask = {
        id: nextId++,
        title,
        description: description || '',
        priority: priority || 'medium',
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    res.json(newTask);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, description, priority, completed } = req.body;
    const task = tasks.find(t => t.id === id);
    if (task) {
        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority !== undefined) task.priority = priority;
        if (completed !== undefined) task.completed = completed;
        res.json(task);
    } else {
        res.status(404).json({ error: 'Task not found' });
    }
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({ message: 'Task deleted' });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3002;
app.listen(PORT, () => {
    console.log(`✅ Task Manager running at http://localhost:${PORT}`);
});