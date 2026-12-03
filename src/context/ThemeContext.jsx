import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/UseLocalStorage";

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useLocalStorage("theme", "jedy");
  useEffect(() => {
  document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
  setTheme(theme === "jedy" ? "syth" : "jedy");
  };

  const value = { theme, toggleTheme };
  return <ThemeContext value={value}>{children}</ThemeContext>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("themecontext must be used within a provider");
  }
  return context;
};