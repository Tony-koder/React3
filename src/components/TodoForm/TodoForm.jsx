import { useState } from "react";
import { useTodo } from "../../context/TodoContext";
import styles from "./TodoForm.module.css";

function TodoForm() {
  const [text, setText] = useState("");
  const { addTodo } = useTodo();

  const onAdd = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText("");
    }
  };

  return (
    <form onSubmit={onAdd} className={styles.wrapper}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
      />
      <button>Add</button>
    </form>
  );
}

export default TodoForm;