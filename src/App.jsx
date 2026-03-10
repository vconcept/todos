import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  // state for storing tasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add new tasks
  const addTask = (task) => {
    setTasks((prev) => [...prev, task])
  };

  const deleteTask = (id) => {
  setTasks((prev) => prev.filter((task) => task.id !== id));
};

const toggleComplete = (id) => {
  setTasks(
    tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

const editTask = (id, updatedTask) => {
  setTasks(
    tasks.map(task =>
      task.id === id
        ? { ...task, ...updatedTask }
        : task
    )
  );
};


  return (
    <div>
      <h1>To-Do List</h1>

      <div className="task-form">
        <TaskForm addTask={addTask}/>
      </div>

      <div className="task-list">
        <div className="filter-buttons" style={{ marginBottom: '20px' }}>
          <button onClick={() => setFilter('all')}>All</button>
          <button onClick={() => setFilter('active')}>Active</button>
          <button onClick={() => setFilter('completed')}>Completed</button>
        </div>
        <TaskList 
          tasks={tasks} 
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
          filter={filter}
        />
      </div>
    </div>
  );
}

export default App;
