import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: #E6E6E6;
  backdrop-filter: blur(10px);
  border-bottom: 22px solid #D26945;
  position: sticky;
  top: 0;
  margin: 0;
  width: 100%;
  z-index: 1000;
  box-sizing: border-box;
`;

export const ConteinerLogo = styled.div`
    width: 12%;
    height: auto;
`;

export const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
`;

export const LogoIcon = styled.img`
  height: auto;
  width: 100%;
  max-width: 180px;
  object-fit: contain;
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
  color: ${props => props.$isActive ? '#D26945' : '#aaa'};
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: ${props => props.$isActive ? '600' : '400'};
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  text-transform: uppercase;
`;

export const ActiveIndicator = styled.div`
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background-color: #D26945;
  border-radius: 2px;
  transition: all 0.3s ease;
`;

export const DivButton = styled.div`
    width: 12%;
    height: auto;
    display: flex;
    justify-content: center;
    
`;

export const Button = styled.button`
  background: transparent;
  border: 2px solid #000; 
  color: #000;
  padding: 5% 10%;
  font-weight: 600;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.2s ease;
  width: 80px;
  height: 30px;
  padding: 0; 
`;
