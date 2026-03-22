import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { authApi } from '../api';
import { useAuthStore } from '../stores/authStore';
import { Button, Card, Input, Label } from '../components/ui';

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.theme.bg.primary};
  padding: 24px;
`;

const Box = styled(Card)`
  width: 100%;
  max-width: 400px;
  padding: 40px;
`;

const Title = styled.h1`
  font-family: ${p => p.theme.font.display};
  font-size: 28px;
  font-weight: 800;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '';
    width: 8px; height: 8px;
    background: ${p => p.theme.accent.primary};
    border-radius: 50%;
    box-shadow: 0 0 10px ${p => p.theme.accent.primary};
  }
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: ${p => p.theme.text.muted};
  margin-bottom: 32px;
`;

const Field = styled.div`
  margin-bottom: 16px;
`;

const Error = styled.div`
  background: ${p => p.theme.accent.dangerBg};
  color: ${p => p.theme.accent.danger};
  border: 1px solid ${p => p.theme.accent.danger}30;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 16px;
`;

const Footer = styled.p`
  text-align: center;
  font-size: 13px;
  color: ${p => p.theme.text.muted};
  margin-top: 24px;

  a {
    color: ${p => p.theme.accent.primary};
    text-decoration: none;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`;

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login(email, password);
      setAuth(data.user, data.token);
      navigate('/problems');
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Login gagal. Periksa email dan password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Box>
        <Title>Judge0 PlayGround</Title>
        <Subtitle>Masuk ke akun kamu</Subtitle>

        {error && <Error>{error}</Error>}

        <form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="kamu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </Field>
          <Field>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </Field>
          <Button type="submit" fullWidth disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Masuk...' : 'Masuk'}
          </Button>
        </form>

        <Footer>
          Belum punya akun? <Link to="/register">Daftar sekarang</Link>
        </Footer>
      </Box>
    </Page>
  );
}