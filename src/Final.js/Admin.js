import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Admin() {
  const [skills, setSkills] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/homepage");
    } else {
      fetchSkills();
    }
  }, [navigate]);

  const fetchSkills = async () => {
    const res = await fetch('http://localhost:4000/skills');
    const data = await res.json();
    setSkills(data);
  };

  const handleUpdate = async (skill) => {
    await fetch('http://localhost:4000/update-skill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...skill, isworking: 1 })
    });
    fetchSkills();
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>Admin Skill Records</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th>Roll No</th>
            <th>Skill</th>
            <th>Proficiency</th>
            <th>Hours</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((s, i) => (
            <tr key={i} style={{ backgroundColor: s.isworking ? '#eaffea' : '#ffeaea' }}>
              <td>{s.rollno}</td>
              <td>{s.skill_name}</td>
              <td>{s.proficiency}</td>
              <td>{s.hours}</td>
              <td>{s.isworking ? 'Active' : 'Deleted'}</td>
              <td>
                <button onClick={() => handleUpdate(s)}>
                  {s.isworking ? 'Save' : 'Restore'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
