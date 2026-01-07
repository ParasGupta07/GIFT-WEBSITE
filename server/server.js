// server/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello from Node.js server');
});

// Define your API routes here
app.get('/api/admin', (req, res) => {
  res.json({ message: 'This is the admin dashboard' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
