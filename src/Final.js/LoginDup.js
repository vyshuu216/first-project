import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginDup() {
  const [rollno, setRollno] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ rollno, password })
      });

      const data = await res.json();

      if (data.message === "Login successful") {
        localStorage.setItem("rollno", data.rollno);
        localStorage.setItem("role", data.role);
        navigate("/homepage", { state: { rollno: data.rollno } });
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      alert("Login failed");
      console.error(error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Roll No"
        value={rollno}
        onChange={(e) => setRollno(e.target.value)}
      /><br /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginDup;
