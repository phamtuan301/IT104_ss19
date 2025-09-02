import React from "react";
import { useTheme } from "./ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
   <div>
    <h1>My Themed App</h1>
      <button onClick={toggleTheme} style={{backgroundColor: "black", color:"white"}}>
        Toggle Theme
      </button>
   </div>
  );
}