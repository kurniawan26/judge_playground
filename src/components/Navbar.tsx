import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuthStore } from '../stores/authStore';
import { useThemeStore } from '../stores/themeStore';
import { Button } from '../ui';

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  height: 56px;
  background: ${p => p.theme.surface.default};
  border-bottom: 1px solid ${p => p.theme.border.default};
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 24px;
  backdrop-filter: blur(12px);
`;

const Logo = styled(Link)`
  font-family: ${p => p.theme.font.display};
  font-weight: 800;
  font-size: 18px;
  color: ${p => p.theme.text.primary};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: ${p => p.theme.accent.primary};
    border-radius: 50%;
    box-shadow: 0 0 8px ${p => p.theme.accent.primary};
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
`;

const NavLink = styled(Link)`
  font-size: 13px;
  font-weight: 500;
  color: ${p => p.theme.text.secondary};
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.15s;

  &:hover {
    background: ${p => p.theme.bg.tertiary};
    color: ${p => p.theme.text.primary};
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ThemeBtn = styled.button`
  background: ${p => p.theme.surface.raised};
  border: 1px solid ${p => p.theme.border.default};
  color: ${p => p.theme.text.primary};
  width: 34px;
  height: 34px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  transition: border-color 0.15s;

  &:hover { border-color: ${p => p.theme.accent.primary}; }
`;

const UserInfo = styled.span`
  font-size: 12px;
  color: ${p => p.theme.text.muted};
`;

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuthStore();
  const { isDark, toggle } = useThemeStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Nav>
      <Logo to="/">Judge0 PlayGround</Logo>

      <NavLinks>
        <NavLink to="/problems">Problems</NavLink>
        {isAuthenticated && <NavLink to="/submissions">My Submissions</NavLink>}
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
      </NavLinks>

      <Right>
        <ThemeBtn onClick={toggle} title="Toggle theme">
          {isDark ? '☀️' : '🌙'}
        </ThemeBtn>

        {isAuthenticated ? (
          <>
            <UserInfo>{user?.email}</UserInfo>
            <Button variant="secondary" size="sm" onClick={handleLogout}>Logout</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
            <Button variant="primary" size="sm" onClick={() => navigate('/register')}>Register</Button>
          </>
        )}
      </Right>
    </Nav>
  );
}