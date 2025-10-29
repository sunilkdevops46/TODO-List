import React, { useState } from "react";
import api from "../api/AxiosInstance";
import { useNavigate } from "react-router-dom";

const Add_todo = () => {
  const [task, setTask] = useState({ title: "", status: "Pending" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task.title.trim()) return alert("Task title cannot be empty!");
    try {
      await api.post("/todo_list", task);
      alert("✅ Task added successfully!");
      setTask({ title: "", status: "Pending" });
      navigate("/view");
    } catch (error) {
      alert("❌ Error adding task!", error);
    }
  };

  return (
    <div className="p-4 border rounded shadow-sm bg-white">
      <h3 className="text-center mb-4">Add New Task</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Task Title</label>
          <input
            type="text"
            className="form-control"
            value={task.title || ""}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            placeholder="Enter your task..."
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Status</label>
          <select
            className="form-select"
            value={task.status}
            onChange={(e) => setTask({ ...task, status: e.target.value })}
          >
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          <i className="fa-solid fa-plus me-2"></i>Add Task
        </button>
      </form>
    </div>
  );
};

export default Add_todo;
