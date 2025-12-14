const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',  // Add your MySQL password if any
  database: 'kitsw'
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('MySQL Connected');
  }
});

// Login Route
app.post('/login', (req, res) => {
  const { rollno, password } = req.body;

  connection.query(
    'SELECT * FROM users WHERE rollno = ? AND password = ?',
    [rollno, password],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Database error' });
      }

      if (results.length > 0) {
        return res.json({ message: 'Login successful' });
      } else {
        return res.json({ message: 'Invalid roll number or password' });
      }
    }
  );
});

// Signup Route
app.post('/signup', (req, res) => {
  const { name, rollno, password } = req.body;

  connection.query(
    'INSERT INTO users (name, rollno, password) VALUES (?, ?, ?)',
    [name, rollno, password],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Signup failed' });
      }

      res.json({ message: 'Signup successful' });
    }
  );
});

// Get chart data by rollno
app.get('/charts/:rollno', (req, res) => {
  const rollno = req.params.rollno;

  connection.query(
    'SELECT * FROM skills WHERE rollno = ?',
    [rollno],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(results);
    }
  );
});

// Add or Update Skill
app.post('/add-skill', (req, res) => {
  const {
    rollno, skill, proficiency, hours,
    monday, tuesday, wednesday,
    thursday, friday, saturday, sunday
  } = req.body;

  connection.query(
    'INSERT INTO skills (rollno, skill_name, proficiency, hours, isworking, monday, tuesday, wednesday, thursday, friday, saturday, sunday) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE proficiency=?, hours=?, isworking=1, monday=?, tuesday=?, wednesday=?, thursday=?, friday=?, saturday=?, sunday=?',
    [
      rollno, skill, proficiency, hours,
      monday, tuesday, wednesday, thursday, friday, saturday, sunday,
      proficiency, hours, monday, tuesday, wednesday, thursday, friday, saturday, sunday
    ],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Error saving skill' });
      }
      res.json({ message: 'Skill added/updated' });
    }
  );
});

// Delete skills by rollno
app.post('/delete-skill', (req, res) => {
  const { rollno } = req.body;

  connection.query(
    'UPDATE skills SET isworking = 0 WHERE rollno = ?',
    [rollno],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Error deleting skill' });
      }
      res.json({ message: 'Skill deleted' });
    }
  );
});
// Delete a single skill by ID
app.post('/delete-one-skill', (req, res) => {
  const { id } = req.body;

  connection.query(
    'UPDATE skills SET isworking = 0 WHERE id = ?',
    [id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Error deleting skill' });
      }
      res.json({ message: 'Skill deleted successfully' });
    }
  );
});


// Update a skill (Restore)
app.post('/update-skill', (req, res) => {
  const {
    id, skill_name, proficiency, hours, isworking
  } = req.body;

  connection.query(
    'UPDATE skills SET skill_name=?, proficiency=?, hours=?, isworking=? WHERE id=?',
    [skill_name, proficiency, hours, isworking, id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.json({ message: 'Error updating skill' });
      }
      res.json({ message: 'Skill updated' });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});