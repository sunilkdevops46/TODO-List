import React, { useEffect, useState } from "react";
import api from "../api/AxiosInstance";

const View_todo = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editStatus, setEditStatus] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await api.get("/todo_list");
      setTodos(res.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (todo) => {
    try {
      const updated = { ...todo, status: todo.status === "Completed" ? "Pending" : "Completed" };
      await api.put(`/todo_list/${todo.id}`, updated);
      fetchTodos();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const openEditModal = (todo) => {
    setSelectedTodo(todo);
    setEditTitle(todo.title);
    setEditStatus(todo.status);
    new window.bootstrap.Modal(document.getElementById("editModal")).show();
  };

  const handleEditSubmit = async () => {
    try {
      await api.put(`/todo_list/${selectedTodo.id}`, {
        title: editTitle,
        status: editStatus,
      });
      fetchTodos();
      window.bootstrap.Modal.getInstance(document.getElementById("editModal")).hide();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/todo_list/${id}`);
      fetchTodos();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3 fw-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4 fw-bold">All Tasks</h2>

      <div className="card shadow-sm">
        <ul className="list-group list-group-flush">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <input
                  type="checkbox"
                  className="form-check-input me-2"
                  checked={todo.status === "Completed"}
                  onChange={() => handleStatusChange(todo)}
                />
                <span
                  style={{
                    textDecoration:
                      todo.status === "Completed" ? "line-through" : "none",
                    color: todo.status === "Completed" ? "green" : "black",
                    fontWeight: "500",
                  }}
                >
                  {todo.title}
                </span>{" "}
                <small className="text-muted">({todo.status})</small>
              </div>

              <div>
                <button
                  className="btn btn-outline-primary btn-sm me-2"
                  onClick={() => openEditModal(todo)}
                >
                  <i className="fa-solid fa-pen"></i>
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDelete(todo.id)}
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="modal fade"
        id="editModal"
        tabIndex="-1"
        aria-labelledby="editModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold" id="editModalLabel">
                Edit Task
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Status</label>
                <select
                  className="form-select"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleEditSubmit}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View_todo;
