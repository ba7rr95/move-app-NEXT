import { useState } from 'react';
import { useRouter } from 'next/router';
import { Alert, Button, Container, Link, Paper, Stack, TextField, Typography } from '@mui/material';
import { useAuth } from '../components/AuthContext';

export default function Register() {
  const router = useRouter();
  const { register } = useAuth();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(values);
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
            Register
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} />
          <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
          <TextField label="Password" type="password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
          <Typography color="text.secondary">
            Already registered? <Link component="button" onClick={() => router.push('/login')}>Login</Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
