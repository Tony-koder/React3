import { useTodo } from "../../context/TodoContext";
import TodoCard from "../TodoCard";
import styles from "./TodoList.module.css";

function TodoList() {
  const { visibleTodos: todos } = useTodo();

  return (
    <>
      <h2>TodoList</h2>
      <div className={styles.wrapper}>
         {todos.map((todo) => (
          <TodoCard key={todo.id} {...todo} />
        ))}
      </div>
    </>
  );
}

export default TodoList;