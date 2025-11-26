import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [year, setYear] = useState('1st');
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [matches, setMatches] = useState([]);
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  const signup = async () => {
    const res = await fetch('http://localhost:5001/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, firstName, year })
    });
    const data = await res.json();
    setToken(data.token);
    setUserId(data.user.id);
    localStorage.setItem('token', data.token);
    localStorage.setItem('userId', data.user.id);
    alert('Signed up! User ID: ' + data.user.id);
  };

  const login = async () => {
    const res = await fetch('http://localhost:5001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    setToken(data.token);
    setUserId(data.user.id);
    localStorage.setItem('token', data.token);
    localStorage.setItem('userId', data.user.id);
    alert('Logged in! User ID: ' + data.user.id);
  };

  const runMatching = async () => {
    const res = await fetch('http://localhost:5001/api/matches/run-matching', {
      method: 'POST'
    });
    const data = await res.json();
    alert(`Matching complete! ${data.matchCount} matches created`);
  };

  const getMatches = async () => {
    const res = await fetch(`http://localhost:5001/api/matches/my-matches?userId=${userId}`);
    const data = await res.json();
    setMatches(data.matches);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎯 Roomeet MVP</h1>
        
        {!token ? (
          <div style={{maxWidth: '400px', margin: '0 auto'}}>
            <h2>Sign Up / Login</h2>
            <input 
              placeholder="Email (@uchicago.edu)" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              style={{width: '100%', padding: '10px', margin: '5px'}}
            />
            <input 
              type="password"
              placeholder="Password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              style={{width: '100%', padding: '10px', margin: '5px'}}
            />
            <input 
              placeholder="First Name" 
              value={firstName} 
              onChange={e => setFirstName(e.target.value)}
              style={{width: '100%', padding: '10px', margin: '5px'}}
            />
            <select value={year} onChange={e => setYear(e.target.value)} style={{width: '100%', padding: '10px', margin: '5px'}}>
              <option>1st</option>
              <option>2nd</option>
              <option>3rd</option>
              <option>4th</option>
            </select>
            <button onClick={signup} style={{padding: '10px 20px', margin: '10px'}}>Sign Up</button>
            <button onClick={login} style={{padding: '10px 20px', margin: '10px'}}>Login</button>
          </div>
        ) : (
          <div>
            <h2>Welcome! User ID: {userId}</h2>
            <button onClick={runMatching} style={{padding: '10px 20px', margin: '10px'}}>🎲 Run Matching</button>
            <button onClick={getMatches} style={{padding: '10px 20px', margin: '10px'}}>💘 View My Matches</button>
            <button onClick={() => {
              setToken(null);
              localStorage.clear();
            }} style={{padding: '10px 20px', margin: '10px'}}>Logout</button>

            {matches.length > 0 && (
              <div style={{marginTop: '20px'}}>
                <h3>Your Matches:</h3>
                {matches.map(m => (
                  <div key={m.id} style={{background: '#444', padding: '15px', margin: '10px', borderRadius: '8px'}}>
                    <strong>{m.match_name}</strong> ({m.match_email})
                    <br/>
                    <small>Matched: {new Date(m.matched_at).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
