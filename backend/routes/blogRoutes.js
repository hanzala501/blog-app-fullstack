// routes/blogRoutes.js
const express = require('express');
const Blog = require('../models/blogModel'); // Import the Blog model

const router = express.Router();

// Route to get all blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find(); // Find all blogs in the database
    res.json(blogs); // Return the blogs as JSON
  } catch (error) {
    res.status(500).json({ message: 'Error fetching blogs' });
  }
});

// Route to create a new blog post
router.post('/', async (req, res) => {
  const { title, content, author } = req.body;

  const newBlog = new Blog({
    title,
    content,
    author
  });

  try {
    const savedBlog = await newBlog.save();
    res.json(savedBlog); // Return the saved blog as JSON
  } catch (error) {
    res.status(500).json({ message: 'Error saving blog post' });
  }
});

module.exports = router;
