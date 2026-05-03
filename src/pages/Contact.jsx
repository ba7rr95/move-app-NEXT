import { Button, Paper, Stack, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import FormInput from '../components/FormInput.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useForm } from '../hooks/useForm.js';

const initialValues = {
  name: '',
  email: '',
  message: '',
};

const createValidateContact = (t) => (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = t('fieldRequired', { field: t('name') });
  if (!values.email.trim()) errors.email = t('fieldRequired', { field: t('email') });
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = t('validEmail');
  if (!values.message.trim()) errors.message = t('fieldRequired', { field: t('message') });
  return errors;
};

export default function Contact() {
  const { showToast } = useToast();
  const { t } = useLanguage();
  const form = useForm(initialValues, createValidateContact(t));

  const submitContact = async () => {
    const success = await form.handleSubmit(() => {
      showToast(t('messageSent'), 'success');
    });

    if (success) form.reset();
  };

  return (
    <PageContainer sx={{ maxWidth: 760 }}>
      <Paper sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack spacing={1}>
            <Typography variant="h3" component="h1" fontWeight={800}>
              {t('contactTitle')}
            </Typography>
            <Typography color="text.secondary">{t('contactIntro')}</Typography>
          </Stack>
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
              name="message"
              label={t('message')}
              values={form.values}
              errors={form.errors}
              onChange={form.handleChange}
              multiline
              minRows={5}
            />
            <Button
              variant="contained"
              size="large"
              startIcon={<SendIcon />}
              onClick={submitContact}
              disabled={form.isSubmitting}
            >
              {t('sendMessage')}
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </PageContainer>
  );
}
