import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 4rem 2rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Arial', sans-serif;
`;

const Title = styled.h2`
  color: #2c3e50;
  font-size: 3rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
`;

const Subtitle = styled.p`
  color: #555;
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const Description = styled.p`
  color: #777;
  font-size: 1rem;
  line-height: 1.5;
`;

const Home = () => {
  return (
    <Container>
      <Title>Welcome to My Blog</Title>
      <Subtitle>Discover insights, tutorials, and thoughts on web development</Subtitle>
      <Description>This is a simple blog website built with React, featuring modern design and responsive layouts. Explore our collection of articles on various programming topics.</Description>
    </Container>
  );
};

export default Home;