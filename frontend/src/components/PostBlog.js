import React, { useState } from 'react';
import axios from 'axios';
import './PostBlog.css'; // Import the CSS file for styling

const BlogPost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending a POST request to backend to create a new blog post
      await axios.post('http://localhost:5000/api/blogs', { title, content, author });
      // Resetting the form after submission
      setTitle('');
      setContent('');
      setAuthor('');
      alert('Blog post created!');
    } catch (error) {
      console.error(error);
      alert('Error creating blog post');
    }
  };

  return (
    <div className="blog-post-container">
      <h2>Create a New Blog Post</h2>
      <form className="blog-post-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default BlogPost;
