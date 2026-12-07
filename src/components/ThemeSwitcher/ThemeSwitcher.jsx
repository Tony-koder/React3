import { useTheme } from "../../context/ThemeContext";
import styles from "./ThemeSwitcher.module.css";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`${styles.wrapper} ${styles[theme]}`}>
      <button onClick={toggleTheme}>
        Change to: {theme === "jedy" ? "syth" : "jedy"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;