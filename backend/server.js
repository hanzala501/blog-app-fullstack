const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes'); // Import blog routes

const app = express();
const PORT = 5000;

// Enable CORS for all routes
app.use(cors());

// Middleware to parse JSON requests
app.use(express.json());

// Root route (for testing if server is up and running)
app.get('/', (req, res) => {
  res.send('Server is up and running!');
});

// Favicon route
app.get('/favicon.ico', (req, res) => {
  res.status(204).send(); // No Content
});

// Blog API route
app.use('/api/blogs', blogRoutes); // Make sure this is working

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/blogDB', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log('Error connecting to MongoDB: ', error);
  });
