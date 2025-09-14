import React from "react";
import axios from "axios";

const TaskItem = ({ task, fetchTasks }) => {
  const token = localStorage.getItem("token");

  const toggleComplete = async () => {
    await axios.put(
      `http://localhost:5000/api/tasks/${task._id}`,
      { completed: !task.completed },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchTasks();
  };

  const deleteTask = async () => {
    await axios.delete(
      `http://localhost:5000/api/tasks/${task._id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchTasks();
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "5px", margin: "5px" }}>
      <h4 style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</h4>
      <p>{task.description}</p>
      <button onClick={toggleComplete}>{task.completed ? "Undo" : "Complete"}</button>
      <button onClick={deleteTask}>Delete</button>
    </div>
  );
};

export default TaskItem;
