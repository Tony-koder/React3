import  {useEffect, useState} from "react";

export const useLocalStorage = (key, initialValue = []) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.error("Could not read from localStorage", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("could not write to localStorage", error);
    }
  }, [value, key]);

    return [value, setValue];
};