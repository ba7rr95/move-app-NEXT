import { Button, Stack } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import FormInput from './FormInput.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useForm } from '../hooks/useForm.js';

export const movieInitialValues = {
  title: '',
  description: '',
  imageUrl: '',
  rating: '',
};

export const createValidateMovie = (t) => (values) => {
  const errors = {};

  if (!values.title.trim()) errors.title = t('fieldRequired', { field: t('title') });
  if (!values.description.trim()) errors.description = t('fieldRequired', { field: t('description') });
  if (!values.imageUrl.trim()) errors.imageUrl = t('fieldRequired', { field: t('imageUrl') });
  if (values.imageUrl && !/^https?:\/\/.+/i.test(values.imageUrl)) errors.imageUrl = t('validUrl');
  if (!values.rating) errors.rating = t('fieldRequired', { field: t('rating') });
  if (values.rating && (Number(values.rating) < 0 || Number(values.rating) > 10)) {
    errors.rating = t('ratingRange');
  }

  return errors;
};

export default function MovieForm({ initialValues = movieInitialValues, onSubmit, submitLabel = 'Save Movie' }) {
  const { t } = useLanguage();
  const form = useForm(initialValues, createValidateMovie(t));

  const submitMovie = async () => {
    const success = await form.handleSubmit(onSubmit);
    if (success) form.reset();
  };

  return (
    <Stack spacing={2}>
      <FormInput name="title" label={t('title')} values={form.values} errors={form.errors} onChange={form.handleChange} />
      <FormInput
        name="description"
        label={t('description')}
        values={form.values}
        errors={form.errors}
        onChange={form.handleChange}
        multiline
        minRows={4}
      />
      <FormInput
        name="imageUrl"
        label={t('imageUrl')}
        values={form.values}
        errors={form.errors}
        onChange={form.handleChange}
      />
      <FormInput
        name="rating"
        label={t('rating')}
        values={form.values}
        errors={form.errors}
        onChange={form.handleChange}
        type="number"
        inputProps={{ min: 0, max: 10, step: 0.1 }}
      />
      <Button variant="contained" size="large" startIcon={<SaveIcon />} onClick={submitMovie} disabled={form.isSubmitting}>
        {submitLabel === 'Save Movie' ? t('saveMovie') : submitLabel}
      </Button>
    </Stack>
  );
}
