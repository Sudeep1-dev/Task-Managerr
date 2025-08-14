import React, { useState } from 'react';
import API from '../api';

function TaskForm({ refresh }) {
  const [title, setTitle] = useState('');

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Task title cannot be empty');
      return;
    }

    try {
      await API.post('/tasks', { title, completed: false });
      setTitle('');
      refresh();
    } catch (error) {
      alert('Error adding task');
      console.error(error);
    }
  };

  return (
    <form onSubmit={addTask} className="flex gap-4 mb-6">
      <input
        className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter a new task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">Add Task</button>
    </form>
  );
}

export default TaskForm;