import { useLocation } from 'react-router-dom';
import {
  HeaderContainer,
  Logo,
  LogoIcon,
  Nav,
  NavList,
  NavItem,
  NavLink,
  ActiveIndicator
} from './Styles.js';

export default function Header() {
  const location = useLocation();
  
  // Lista de abas
  const tabs = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/account', label: 'Account' },
  ];

  return (
    <HeaderContainer>
      <Logo to="/">
        <LogoIcon>CS2</LogoIcon>
        BlogVG
      </Logo>

      <Nav>
        <NavList>
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            
            return (
              <NavItem key={tab.path}>
                <NavLink 
                  to={tab.path}
                  $isActive={isActive}
                >
                  {tab.label}
                </NavLink>
                
                {isActive && <ActiveIndicator />}
              </NavItem>
            );
          })}
        </NavList>
      </Nav>
    </HeaderContainer>
  );
}