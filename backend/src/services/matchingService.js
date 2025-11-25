const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

function getWeekInfo() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now - start;
  const oneWeek = 1000 * 60 * 60 * 24 * 7;
  const weekNumber = Math.ceil(diff / oneWeek);
  return { weekNumber, year: now.getFullYear() };
}

async function runMatchingAlgorithm() {
  const { weekNumber, year } = getWeekInfo();
  
  try {
    const usersResult = await pool.query(
      'SELECT id, first_name, email, year FROM users WHERE is_active = true AND is_opted_in = true'
    );

    const users = usersResult.rows;
    console.log(`Found ${users.length} users for matching`);

    if (users.length < 2) {
      return { matchCount: 0, message: 'Not enough users' };
    }

    const shuffled = [...users].sort(() => Math.random() - 0.5);
    const matched = new Set();
    let matchCount = 0;

    for (let i = 0; i < shuffled.length - 1; i += 2) {
      if (!matched.has(shuffled[i].id) && !matched.has(shuffled[i + 1].id)) {
        await pool.query(
          'INSERT INTO matches (user_a_id, user_b_id) VALUES ($1, $2)',
          [shuffled[i].id, shuffled[i + 1].id]
        );
        matched.add(shuffled[i].id);
        matched.add(shuffled[i + 1].id);
        matchCount++;
        
        console.log(`Matched: ${shuffled[i].first_name} + ${shuffled[i + 1].first_name}`);
      }
    }

    return { matchCount, totalUsers: users.length };
  } catch (error) {
    console.error('Matching error:', error);
    throw error;
  }
}

module.exports = { runMatchingAlgorithm };
