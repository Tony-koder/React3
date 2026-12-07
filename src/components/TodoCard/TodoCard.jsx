import { useState } from "react";
import { useTodo } from "../../context/TodoContext";
import styles from "./TodoCard.module.css";

function TodoCard({ title, createdAt, id, completed, due, description }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(title);

  const { removeTodo, toggleTodo, editTodo } = useTodo();
   const date = new Date(createdAt).toLocaleString();

  const onEdit = () => {
    setIsEditing((prev) => !prev);
    if (isEditing) {
      editTodo(id, newText, "title");
    }
    setNewText(title);
  };

  return (
    <div className={styles.wrapper}>
      <input
        onChange={() => toggleTodo(id, "completed")}
        type="checkbox"
        checked={completed}
      />
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <h2>{title}</h2>
      )}
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <section>Description: {description}</section>
      )}

      <p>created: {date}</p>
      <p>due: {due}</p>
      <button onClick={() => removeTodo(id)}>Delete</button>
      <button onClick={onEdit}>{isEditing ? "Save" : "Edit"}</button>
    </div>
  );
}

export default TodoCard;