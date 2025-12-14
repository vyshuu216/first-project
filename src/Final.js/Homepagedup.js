import React, { useState, useEffect } from 'react';
import Barchart from './Barchart';
import WeeklyProject from './WeeklyProject';
import { useNavigate, useLocation } from 'react-router-dom';

function Homepage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [rollno, setRollno] = useState('');
  const [skill, setSkill] = useState('');
  const [proficiency, setProficiency] = useState('Beginner');
  const [message, setMessage] = useState('');
  const [hours, setHours] = useState('');
  const [showCharts, setShowCharts] = useState(false);
  const [chartData, setChartData] = useState(null);

  const [monday, setMonday] = useState("");
  const [tuesday, setTuesday] = useState("");
  const [wednesday, setWednesday] = useState("");
  const [thursday, setThursday] = useState("");
  const [friday, setFriday] = useState("");
  const [saturday, setSaturday] = useState("");
  const [sunday, setSunday] = useState("");

  useEffect(() => {
    if (location.state && location.state.rollno) {
      setRollno(location.state.rollno);
    }
    fetchSkills();
  }, [location]);

  const fetchSkills = async () => {
    try {
      const res = await fetch('http://localhost:4000/skills');
      const data = await res.json();

      const userRole = localStorage.getItem("role");
      const userRollno = localStorage.getItem("rollno");

      const visibleData = userRole === "admin"
        ? data
        : data.filter(item => item.rollno === userRollno);
      setSkills(visibleData);

      if (!rollno && userRole !== "admin") {
        setRollno(userRollno);
      }

    } catch (err) {
      console.error('Error fetching skills:', err);
      setSkills([]);
    }
  };

  const handleAdd = async () => {
    const res = await fetch('http://localhost:4000/add-skill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rollno,
        skill,
        proficiency,
        hours: parseInt(hours) || 0,
        monday: parseInt(monday) || 0,
        tuesday: parseInt(tuesday) || 0,
        wednesday: parseInt(wednesday) || 0,
        thursday: parseInt(thursday) || 0,
        friday: parseInt(friday) || 0,
        saturday: parseInt(saturday) || 0,
        sunday: parseInt(sunday) || 0,
      }),
    });
    const data = await res.json();
    setMessage(data.message || 'Skill added');
    fetchSkills();
  };

  const handleDelete = async () => {
    await fetch('http://localhost:4000/delete-skill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rollno }),
    });
    setMessage('Skill deleted');
    fetchSkills();
  };

  const handleUpdate = async (skill) => {
    const updatedSkill = { ...skill, isworking: 1 };
    await fetch('http://localhost:4000/update-skill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedSkill),
    });
    fetchSkills();
    setMessage('Skill updated');
  };

  const handleBarChartClick = async () => {
    const response = await fetch('http://localhost:4000/charts/' + rollno);
    const skills = await response.json();
    const chartData = {
      labels: skills.map((s) => s.skill_name),
      datasets: [
        {
          label: 'Hours (Mon–Sun)',
          data: skills.map((s) =>
            s.monday + s.tuesday + s.wednesday + s.thursday + s.friday + s.saturday + s.sunday
          ),
          backgroundColor: skills.map(() => '#' + Math.floor(Math.random() * 16777215).toString(16)),
        },
      ],
    };
    setChartData(chartData);
    setShowCharts(true);
  };

  const uniqueRollnos = [...new Set([...skills.map((s) => s.rollno), rollno].filter(Boolean))];

  return (
    <div style={{ padding: '30px' }}>
      <h2>Skill Management</h2>

      <div style={{ marginBottom: '20px' }}>
        <select
          onChange={(e) => setRollno(e.target.value)}
          value={rollno}
          disabled={localStorage.getItem("role") !== "admin"}
        >
          <option value="">Select Roll No</option>
          {uniqueRollnos.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <input type="number" placeholder="Hours" value={hours} onChange={(e) => setHours(e.target.value)} />
        <input type="text" placeholder="Skill" value={skill} onChange={(e) => setSkill(e.target.value)} />

        <select value={proficiency} onChange={(e) => setProficiency(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>

        <input type="number" placeholder="Mon" value={monday} onChange={(e) => setMonday(e.target.value)} />
        <input type="number" placeholder="Tue" value={tuesday} onChange={(e) => setTuesday(e.target.value)} />
        <input type="number" placeholder="Wed" value={wednesday} onChange={(e) => setWednesday(e.target.value)} />
        <input type="number" placeholder="Thu" value={thursday} onChange={(e) => setThursday(e.target.value)} />
        <input type="number" placeholder="Fri" value={friday} onChange={(e) => setFriday(e.target.value)} />
        <input type="number" placeholder="Sat" value={saturday} onChange={(e) => setSaturday(e.target.value)} />
        <input type="number" placeholder="Sun" value={sunday} onChange={(e) => setSunday(e.target.value)} />

        <button onClick={handleAdd}>Add/Update Skill</button>
        <button onClick={handleDelete}>Delete Rollno</button>

        {message && <p style={{ color: 'green' }}>{message}</p>}
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th>Rollno</th>
            <th>Skill</th>
            <th>Proficiency</th>
            <th>Hours</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((s, i) => (
            <tr key={i} style={{ backgroundColor: s.isworking ? '#eaffea' : '#ffeaea' }}>
              <td>{s.rollno}</td>
              <td>{s.skill_name}</td>
              <td>{s.proficiency}</td>
              <td>
                <input
                  type="number"
                  value={s.hours || 0}
                  onChange={(e) => {
                    s.hours = +e.target.value;
                    setSkills([...skills]);
                  }}
                />
              </td>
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

      <div className="button-wrapper" style={{ textAlign: 'center', marginTop: '20px' }}>
        <button className="button" onClick={handleBarChartClick}>View Bar Chart</button>
      </div>

      {showCharts && chartData && (
        <>
          <Barchart data={chartData} />
          <WeeklyProject chartData={chartData} />
        </>
      )}
    </div>
  );
}

export default Homepage;
