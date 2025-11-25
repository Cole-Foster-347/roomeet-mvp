const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const matchRoutes = require('./routes/matchRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/matches', matchRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Roomeet backend is running!' });
});

app.listen(PORT, () => {
  console.log('════════════════════════════════════');
  console.log('🚀 Roomeet backend running on port ' + PORT);
  console.log('🔐 Signup: POST /api/auth/signup');
  console.log('🔐 Login: POST /api/auth/login');
  console.log('💘 Matching: POST /api/matches/run-matching');
  console.log('💘 My matches: GET /api/matches/my-matches?userId=1');
  console.log('════════════════════════════════════');
});
