import React, { useContext } from "react";
import { AppContext } from "./AppContext";

function Home() {
  const { theme, toggleTheme } = useContext(AppContext);

  return (
    <div className={`home ${theme}`}>
      <p>Current Theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>
        {theme === "light" ? "🌙 Switch to Dark" : "☀️ Switch to Light"}
      </button>
    </div>
  );
}

export default Home;
