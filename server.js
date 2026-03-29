const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'ctfplayer' && password === 'hunter2') {
    return res.redirect('/admin');
  }

  return res.send('Invalid credentials. Try again.');
});

app.get('/admin', (req, res) => {
  let flag;
  try {
    // Try docker secret path first
    flag = fs.readFileSync('/run/secrets/flag', 'utf8');
  } catch (e) {
    // Fallback to local file
    flag = fs.readFileSync('flag.txt', 'utf8');
  }
  res.send(`<h1>Welcome, admin!</h1><pre>${flag}</pre>`);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Challenge running on http://0.0.0.0:${PORT}`);
});
