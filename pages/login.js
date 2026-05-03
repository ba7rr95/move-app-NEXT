import { useState } from 'react';
import { useRouter } from 'next/router';
import { Alert, Button, Container, Link, Paper, Stack, TextField, Typography } from '@mui/material';
import { useAuth } from '../components/AuthContext';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(values);
      router.push('/movies');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Stack component="form" spacing={2} onSubmit={submit}>
          <Typography variant="h3" fontWeight={800}>
            Login
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
          <TextField label="Password" type="password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
          <Typography color="text.secondary">
            No account? <Link component="button" onClick={() => router.push('/register')}>Register</Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
