import ThemeSwitcher from "./components/ThemeSwitcher";
import TodoFilter from "./components/TodoFilter";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import TodoProvider from "./context/TodoContext";

export default function App() {
  const { theme } = useTheme();
  return (
    <TodoProvider>
      <ThemeSwitcher />
      <div className={`${theme}`}>
        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
    </TodoProvider>
  );
}