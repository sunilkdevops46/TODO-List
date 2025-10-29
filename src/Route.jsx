import React from "react";
import { createBrowserRouter } from "react-router-dom";
import NavBar from "../src/common/ui/NavBar.jsx";

import AddTodo from "./components/add_todo/Add_todo.jsx";
import ViewTodo from "./components/view_todo.jsx/view_todo.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <NavBar />, 
    children: [
      { path: "/", element: <ViewTodo /> },
      { path: "/view", element: <ViewTodo /> },
      { path: "/add", element: <AddTodo /> },
    ],
  },
]);

export default router;
