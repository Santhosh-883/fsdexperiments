import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Arial', sans-serif;
`;

const BlogItem = styled.div`
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  &:hover {
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
`;

const BlogLink = styled(Link)`
  text-decoration: none;
  color: #333;
  &:hover {
    color: #007bff;
  }
`;

const Title = styled.h3`
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
`;

const Summary = styled.p`
  margin: 0;
  color: #555;
  line-height: 1.5;
`;

const blogs = [
  { 
    id: 1, 
    title: 'Getting Started with React', 
    summary: 'An introduction to React, its components, and how to build your first application. Learn the basics of JSX, state, and props.' 
  },
  { 
    id: 2, 
    title: 'Understanding JavaScript ES6 Features', 
    summary: 'Explore the powerful features introduced in ES6, including arrow functions, destructuring, promises, and modules.' 
  },
  { 
    id: 3, 
    title: 'CSS Grid vs Flexbox: When to Use What', 
    summary: 'A comparison of CSS Grid and Flexbox layouts, with examples and use cases to help you choose the right tool for your design.' 
  },
  { 
    id: 4, 
    title: 'Building Responsive Web Designs', 
    summary: 'Tips and techniques for creating websites that work beautifully on all devices, from mobile phones to desktop computers.' 
  },
  { 
    id: 5, 
    title: 'Introduction to Node.js and Express', 
    summary: 'Learn how to build server-side applications with Node.js and the Express framework, including routing and middleware.' 
  },
];

const BlogList = () => {
  return (
    <Container>
      <h2>Blog Posts</h2>
      {blogs.map(blog => (
        <BlogItem key={blog.id}>
          <BlogLink to={`/blog/${blog.id}`}>
            <Title>{blog.title}</Title>
            <Summary>{blog.summary}</Summary>
          </BlogLink>
        </BlogItem>
      ))}
    </Container>
  );
};

export default BlogList;