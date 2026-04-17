import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 2.5rem;
  font-weight: bold;
`;

const Nav = styled.nav`
  display: flex;
`;

const NavLink = styled(Link)`
  margin: 0 1rem;
  text-decoration: none;
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  &:hover {
    background-color: rgba(255,255,255,0.2);
    text-decoration: none;
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Title>My Blog</Title>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/blogs">Blogs</NavLink>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;