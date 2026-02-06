import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const theme = useContext(ThemeContext);

  if (!theme) return null;

  const { dark, setDark } = theme;

  return (
    <button
      onClick={() => setDark(!dark)}
      className="border px-3 py-1 rounded"
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
