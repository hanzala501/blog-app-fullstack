import React from 'react';
import BlogList from './components/BlogList';
import PostBlog from './components/PostBlog';

const App = () => {
  return (
    <div className="App">
      <h1>Welcome to the Blog App</h1>
      <PostBlog />
      <BlogList />
    </div>
  );
};

export default App;
