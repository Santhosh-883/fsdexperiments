import React, { useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
`;

const Title = styled.h2`
  color: #2c3e50;
  margin-bottom: 1rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
`;

const Content = styled.div`
  color: #333;
  font-size: 1.1rem;
`;

const blogs = [
  { 
    id: 1, 
    title: 'Getting Started with React', 
    content: 'React is a popular JavaScript library for building user interfaces. It allows you to create reusable UI components and manage the state of your application efficiently. To get started, you\'ll need to understand JSX, which is a syntax extension for JavaScript that lets you write HTML-like code in your JavaScript files. Components are the building blocks of React applications, and you can create them as functions or classes. State management is crucial for dynamic applications, and React provides hooks like useState for functional components. Props allow you to pass data between components, making your code modular and maintainable.' 
  },
  { 
    id: 2, 
    title: 'Understanding JavaScript ES6 Features', 
    content: 'ES6, also known as ECMAScript 2015, introduced many powerful features to JavaScript. Arrow functions provide a concise syntax for writing function expressions and automatically bind the \'this\' keyword. Destructuring allows you to extract values from arrays and objects into distinct variables. Promises help with asynchronous programming, making it easier to handle operations that take time to complete. Modules let you organize your code into separate files and import/export functionality as needed. Template literals offer a new way to create strings with embedded expressions. These features make JavaScript more expressive and easier to work with.' 
  },
  { 
    id: 3, 
    title: 'CSS Grid vs Flexbox: When to Use What', 
    content: 'CSS Grid and Flexbox are both powerful layout systems, but they serve different purposes. CSS Grid is ideal for two-dimensional layouts, allowing you to create complex grid structures with rows and columns. It\'s perfect for overall page layouts or when you need precise control over both horizontal and vertical positioning. Flexbox, on the other hand, excels at one-dimensional layouts, making it great for aligning items in a single row or column. Use Flexbox for navigation bars, card layouts, or when you need items to wrap responsively. Grid is better for magazine-style layouts or when you need to overlap elements. Often, you\'ll use both in the same project for different parts of your design.' 
  },
  { 
    id: 4, 
    title: 'Building Responsive Web Designs', 
    content: 'Responsive web design ensures your website looks great on all devices. Start with a mobile-first approach, designing for small screens first and then adding styles for larger screens. Use media queries to apply different styles based on screen size. Flexible layouts with percentages and viewport units help content adapt to different screen sizes. Images should be responsive, using max-width: 100% and appropriate sizing. Typography needs to scale well, so use relative units like em or rem. Test your design on various devices and use browser developer tools to simulate different screen sizes. Consider touch interactions for mobile users and optimize performance for slower connections.' 
  },
  { 
    id: 5, 
    title: 'Introduction to Node.js and Express', 
    content: 'Node.js allows you to run JavaScript on the server side, opening up new possibilities for full-stack development. Express is a minimal web framework for Node.js that makes it easy to create web applications and APIs. Start by installing Node.js and creating a package.json file for your project. Express applications are built around middleware functions that process requests. Routing allows you to define how your application responds to different HTTP requests. You can serve static files, handle form data, and integrate with databases. Express makes it simple to create RESTful APIs and render dynamic content. As you build more complex applications, you\'ll want to organize your code into modules and use environment variables for configuration.' 
  },
];

const BlogPost = () => {
  const { id } = useParams();
  const titleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  }, []);

  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return <Container>Blog not found</Container>;
  }

  return (
    <Container>
      <Title ref={titleRef} tabIndex="-1">{blog.title}</Title>
      <Content>{blog.content}</Content>
    </Container>
  );
};

export default BlogPost;