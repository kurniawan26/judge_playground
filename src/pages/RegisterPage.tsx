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

export default function RegisterPage() {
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
      const data = await authApi.register(email, password);
      setAuth(data.user, data.token);
      navigate('/problems');
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors?.email) setError(`Email: ${errors.email.join(', ')}`);
      else setError('Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Box>
        <Title>Daftar Akun</Title>
        <Subtitle>Mulai belajar algoritma hari ini</Subtitle>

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
              placeholder="Min. 8 karakter"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </Field>
          <Button type="submit" fullWidth disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Mendaftar...' : 'Daftar'}
          </Button>
        </form>

        <Footer>
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </Footer>
      </Box>
    </Page>
  );
}