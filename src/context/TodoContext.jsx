import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/UseLocalStorage";

const TodoContext = createContext(null);

export default function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todolist");
  const [filter, setFilter] = useState("all");

    const addTodo = (text) => {
    const newTodo = {
      title: text,
      createdAt: Date.now(),
      due: "N/A",
      completed: false,
      id: crypto.randomUUID(),
      description: "N/A",
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id, key) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, [key]: !todo[key] } : todo,
      ),
    );
  };

  const editTodo = (id, value, key) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, [key]: value } : todo,
      ),
    );
  };

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const value = {
    todos,
    visibleTodos,
    filter,
    setFilter,
    addTodo,
    removeTodo,
    toggleTodo,
    editTodo,
  };
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodo must be used within a provider");
  }
  return context;
};
