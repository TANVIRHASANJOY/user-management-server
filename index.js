// Import dependencies
const express = require('express');
const cors = require('cors');

// Create express app
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());            // Allow cross-origin requests
app.use(express.json());    // Parse JSON body from requests

// Root route
app.get('/', (req, res) => {
  res.send('Users server is running');
});

// Temporary in-memory users list
const users = [
  { id: 1, name: 'Sabana', email: 'sabana@gmail.com' },
  { id: 2, name: 'Sabnoor', email: 'sabnoor@gmail.com' },
  { id: 3, name: 'Sabila', email: 'sabila@gmail.com' },
];

// GET: get all users
app.get('/users', (req, res) => {
  res.send(users);
});

// POST: add new user
app.post('/users', (req, res) => {
  console.log('Received POST request at /users');
  const newUser = req.body;

  // Assign new ID
  newUser.id = users.length + 1;

  // Push new user to array
  users.push(newUser);

  // Send back the newly created user
  res.send(newUser);
});

// Start server
app.listen(port, () => {
  console.log(`✅ Users Server running on port ${port}`);
});
