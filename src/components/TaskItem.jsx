import { useState } from "react";

function TaskItem({ task, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);
  const [editDesc, setEditDesc] = useState(task.description);

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      deleteTask(task.id);
    }
  };

  const handleToggle = () => {
    toggleComplete(task.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    editTask(task.id, { name: editName, description: editDesc });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(task.name);
    setEditDesc(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <textarea
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div>
          <h3>{task.name}</h3>
          <p>{task.description}</p>

          <p>Status: {task.completed ? "✅ Completed" : "⏳ Active"}</p>

          <button onClick={handleEdit}>Edit</button>
          <button onClick={handleToggle}>
            {task.completed ? "Mark as Active" : "Mark as Completed"}
          </button>
          <button onClick={handleDelete} className="delete">Delete</button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
