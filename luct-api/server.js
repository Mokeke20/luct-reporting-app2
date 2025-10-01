require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, sequelize } = require('./models');

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET not found in .env');
  process.exit(1);
}

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: 'Email & password required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ msg: 'Bad credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ msg: 'Bad credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.json({ token, role: user.role });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/reports  (JWT protected example)
app.get('/api/reports', async (req, res) => {
  try {
    const auth = req.headers.authorization?.split(' ')[1];
    if (!auth) return res.status(401).json({ msg: 'No token' });

    const decoded = jwt.verify(auth, process.env.JWT_SECRET);
    const reports = []; // TODO: Sequelize queries
    return res.json(reports);
  } catch (err) {
    console.error(err);
    return res.status(401).json({ msg: 'Invalid token' });
  }
});

/* ---------- boot ---------- */
const PORT = process.env.PORT || 5000;
sequelize.authenticate()
  .then(() => {
    app.listen(PORT, () => console.log(`API ready on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('DB connection failed:', err);
    process.exit(1);
  });