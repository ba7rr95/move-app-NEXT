import { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, Link, Paper, Stack, Typography } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import FormInput from '../components/FormInput.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useForm } from '../hooks/useForm.js';

const initialValues = {
  email: '',
  password: '',
};

const createValidateLogin = (t) => (values) => {
  const errors = {};
  if (!values.email.trim()) errors.email = t('fieldRequired', { field: t('email') });
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = t('validEmail');
  if (!values.password) errors.password = t('fieldRequired', { field: t('password') });
  return errors;
};

export default function Login() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const form = useForm(initialValues, createValidateLogin(t));
  const [formError, setFormError] = useState('');
  const redirectTo = location.state?.from?.pathname || '/movies';

  const submitLogin = async () => {
    setFormError('');
    await form.handleSubmit(async (values) => {
      try {
        await login(values);
        navigate(redirectTo, { replace: true });
      } catch (error) {
        setFormError(t(error.message));
      }
    });
  };

  return (
    <PageContainer sx={{ maxWidth: 560 }}>
      <Paper sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack spacing={1}>
            <Typography variant="h3" component="h1" fontWeight={800}>
              {t('login')}
            </Typography>
            <Typography color="text.secondary">{t('loginIntro')}</Typography>
          </Stack>
          {formError && <Alert severity="error">{formError}</Alert>}
          <Stack spacing={2}>
            <FormInput
              name="email"
              label={t('email')}
              values={form.values}
              errors={form.errors}
              onChange={form.handleChange}
              type="email"
            />
            <FormInput
              name="password"
              label={t('password')}
              values={form.values}
              errors={form.errors}
              onChange={form.handleChange}
              type="password"
            />
            <Button variant="contained" size="large" startIcon={<LoginIcon />} onClick={submitLogin}>
              {t('login')}
            </Button>
            <Typography color="text.secondary">
              {t('noAccount')}{' '}
              <Link component={RouterLink} to="/register">
                {t('register')}
              </Link>
            </Typography>
          </Stack>
        </Stack>
      </Paper>
    </PageContainer>
  );
}
