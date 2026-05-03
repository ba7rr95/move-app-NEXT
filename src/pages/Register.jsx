import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Alert, Button, Link, Paper, Stack, Typography } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import FormInput from '../components/FormInput.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useForm } from '../hooks/useForm.js';

const initialValues = {
  name: '',
  email: '',
  password: '',
};

const createValidateRegister = (t) => (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = t('fieldRequired', { field: t('name') });
  if (!values.email.trim()) errors.email = t('fieldRequired', { field: t('email') });
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = t('validEmail');
  if (!values.password) errors.password = t('fieldRequired', { field: t('password') });
  if (values.password && values.password.length < 6) errors.password = t('passwordLength');
  return errors;
};

export default function Register() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const form = useForm(initialValues, createValidateRegister(t));
  const [formError, setFormError] = useState('');

  const submitRegister = async () => {
    setFormError('');
    await form.handleSubmit(async (values) => {
      try {
        await register(values);
        navigate('/movies');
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
              {t('register')}
            </Typography>
            <Typography color="text.secondary">{t('registerIntro')}</Typography>
          </Stack>
          {formError && <Alert severity="error">{formError}</Alert>}
          <Stack spacing={2}>
            <FormInput name="name" label={t('name')} values={form.values} errors={form.errors} onChange={form.handleChange} />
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
            <Button variant="contained" size="large" startIcon={<PersonAddIcon />} onClick={submitRegister}>
              {t('createAccount')}
            </Button>
            <Typography color="text.secondary">
              {t('alreadyRegistered')}{' '}
              <Link component={RouterLink} to="/login">
                {t('login')}
              </Link>
            </Typography>
          </Stack>
        </Stack>
      </Paper>
    </PageContainer>
  );
}
