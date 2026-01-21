import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: rgba(255, 161, 88, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 2px solid #333;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

export const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 800;
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  
  &:hover {
    color: #ff4655;
  }
`;

export const LogoIcon = styled.span`
  color: #ff4655;
  font-weight: bold;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 0.5rem;
`;

export const NavList = styled.ul`
  display: flex;
  list-style: none;
  gap: 1rem;
  margin: 0;
  padding: 0;
`;

export const NavItem = styled.li`
  position: relative;
`;

export const NavLink = styled(Link)`
  color: ${props => props.$isActive ? '#ff4655' : '#aaa'};
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: ${props => props.$isActive ? '600' : '400'};
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  
  &:hover {
    color: #fff;
    background-color: rgba(255, 70, 85, 0.1);
  }
`;

export const ActiveIndicator = styled.div`
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background-color: #ff4655;
  border-radius: 2px;
  transition: all 0.3s ease;
`;

