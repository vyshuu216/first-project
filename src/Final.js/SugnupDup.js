import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [rollno, setRollno] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await fetch('http://localhost:4000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rollno, password, role }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (data.message === 'Signup successful') {
        navigate('/login');
      }
    } catch (error) {
      console.error('Signup error:', error);
      setMessage('Signup failed. Try again.');
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Signup</h2>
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
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select><br /><br />
      <button onClick={handleSignup}>Signup</button><br /><br />
      {message && <p style={{ color: 'green' }}>{message}</p>}
    </div>
  );
}

export default Signup;
