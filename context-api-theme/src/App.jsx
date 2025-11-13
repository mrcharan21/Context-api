import React, { useState } from "react";
import { AppContext } from "./AppContext";
import Login from "./Login";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const contextValue = { theme, toggleTheme };

  return (
    <AppContext.Provider value={contextValue}>
      <div className={`app ${theme}`}>
        <div className="container">
          <Login />
        </div>
        <div className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </div>
      </div>
    </AppContext.Provider>
  );
}
