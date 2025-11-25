const express = require('express');
const { Pool } = require('pg');
const { runMatchingAlgorithm } = require('../services/matchingService');

const router = express.Router();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

router.post('/run-matching', async (req, res) => {
  try {
    const result = await runMatchingAlgorithm();
    res.json({ message: 'Matching completed', ...result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/my-matches', async (req, res) => {
  try {
    const { userId } = req.query;
    
    const result = await pool.query(
      `SELECT m.id, m.matched_at,
              CASE 
                WHEN m.user_a_id = $1 THEN u2.first_name
                ELSE u1.first_name
              END as match_name,
              CASE 
                WHEN m.user_a_id = $1 THEN u2.email
                ELSE u1.email
              END as match_email
       FROM matches m
       JOIN users u1 ON m.user_a_id = u1.id
       JOIN users u2 ON m.user_b_id = u2.id
       WHERE m.user_a_id = $1 OR m.user_b_id = $1
       ORDER BY m.matched_at DESC`,
      [userId]
    );

    res.json({ matches: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
