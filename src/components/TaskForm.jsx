import { useState } from "react";

function TaskForm({ addTask }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!name.trim() || !description.trim()) {
      setError("All fields are required");
      return;
    }

    const newTask = {
      id: Date.now(),
      name,
      description,
      completed: false,
    };

    addTask(newTask);

    // reset form
    setName("");
    setDescription("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Task</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Task name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
