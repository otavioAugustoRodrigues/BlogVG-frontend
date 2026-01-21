import { useLocation } from 'react-router-dom';
import {
  HeaderContainer,
  ConteinerLogo,
  LogoLink,
  LogoIcon,
  Nav,
  NavList,
  NavItem,
  NavLink,
  ActiveIndicator,
  DivButton,
  Button
} from './Styles.js';
import { CSinfologo } from "../../Assets/index.js";

export default function Header() {
  const location = useLocation();
  
  // Lista de abas
  const tabs = [
    { path: '/hotnews', label: 'Destaque' },
    { path: '/community', label: 'Comunidade' },
    { path: '/marketplace', label: 'Mercado' },
    { path: '/about', label: 'Sobre' },
  ];

  return (
    <HeaderContainer>
      <ConteinerLogo>
        <LogoLink to="/">
         <LogoIcon src={CSinfologo}/>
        </LogoLink>
      </ConteinerLogo>
      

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

      <DivButton>
        <Button>ENTRAR</Button>
      </DivButton>
    </HeaderContainer>
  );
}