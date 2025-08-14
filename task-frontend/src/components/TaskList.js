import React, { useEffect, useState } from 'react';
import API from '../api';
import TaskForm from './TaskForm';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (error) {
      alert('Error fetching tasks');
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        alert('Failed to delete task');
      }
    }
  };

  const toggleComplete = async (task) => {
    try {
      await API.put(`/tasks/${task.id}`, { ...task, completed: !task.completed });
      fetchTasks();
    } catch (err) {
      alert('Failed to update task');
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskTitle(task.title);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingTaskTitle.trim()) {
      alert('Task title cannot be empty');
      return;
    }

    try {
      await API.put(`/tasks/${editingTaskId}`, { title: editingTaskTitle });
      setEditingTaskId(null);
      fetchTasks();
    } catch (error) {
      alert('Error updating task');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Task Manager</h1>
        <TaskForm refresh={fetchTasks} />
        <ul className="space-y-4">
          {tasks.map(task => (
            <li key={task.id} className={`p-4 rounded-lg flex items-center justify-between ${task.completed ? 'bg-green-100' : 'bg-gray-200'}`}>
              <div className="flex items-center">
                <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task)} className="mr-4 h-6 w-6" />
                {editingTaskId === task.id ? (
                  <form onSubmit={handleUpdate}>
                    <input 
                      type="text" 
                      value={editingTaskTitle}
                      onChange={(e) => setEditingTaskTitle(e.target.value)}
                      className="border p-2 rounded-lg"
                    />
                  </form>
                ) : (
                  <span className={`text-lg ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.title}</span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={() => handleEdit(task)} className="text-blue-500">✏️</button>
                <button onClick={() => deleteTask(task.id)} className="text-red-500">🗑️</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskList;