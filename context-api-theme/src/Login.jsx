import React, { useContext } from "react";
import { AppContext } from "./AppContext";

export default function Login() {
  const { theme } = useContext(AppContext);

  return (
    <div className={`login-box ${theme}`}>
      <h3>🔷 Amazing service</h3>
      <h2>Log in</h2>
      <form>
        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Enter your password" />

        <button type="submit" className="login-btn">Log in</button>
        <p className="or">OR</p>
        <button className="create-btn">Create account</button>
      </form>
    </div>
  );
}
