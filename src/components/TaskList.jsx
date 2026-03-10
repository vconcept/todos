import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  editTask,
  filter
}) {
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div>
      <h2>Tasks</h2>

      {filteredTasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editTask={editTask}
          />
        ))
      )}
    </div>
  );
}

