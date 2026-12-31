import React, { useState } from "react";
import { getTheme, applyTheme } from "../utils/theme";

export default function ThemeToggle({ floating = false }) {
  const [theme, setTheme] = useState(getTheme);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <button type="button" className={`theme-toggle ${floating ? "floating" : ""}`} onClick={toggle}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
