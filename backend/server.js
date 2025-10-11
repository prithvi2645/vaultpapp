import express from 'express';




const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Hello from Express backend!');
});

// Example API route
app.get('/api/data', (req, res) => {
  res.json({ message: 'This is your API data.' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
