import { useTodo } from "../../context/TodoContext";
import styles from "./TodoFilter.module.css";

function TodoFilter() {
  const { filter, setFilter } = useTodo();

  return (
    <div className={styles.wrapper}>
      <select
        onChange={(e) => setFilter(e.target.value)}
        value={filter}
        name=""
        id=""
      >
        <option value="all">All</option>
        <option value="completed">Complete</option>
        <option value="active">Active</option>
      </select>
    </div>
  );
}

export default TodoFilter;