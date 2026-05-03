import { Button, Stack, TextField } from '@mui/material';
import { useState } from 'react';

const emptyValues = {
  title: '',
  overview: '',
  posterUrl: '',
  vote_average: '',
  release_date: '',
  genres: '',
};

export default function MovieForm({ initialValues, onSubmit, submitLabel = 'Save Movie' }) {
  const [values, setValues] = useState(initialValues || emptyValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.title.trim()) nextErrors.title = 'Title is required.';
    if (!values.overview.trim()) nextErrors.overview = 'Description is required.';
    if (!values.posterUrl.trim()) nextErrors.posterUrl = 'Poster URL is required.';
    if (values.posterUrl && !/^https?:\/\/.+/i.test(values.posterUrl)) nextErrors.posterUrl = 'Enter a valid URL.';
    if (values.vote_average === '') nextErrors.vote_average = 'Rating is required.';
    if (values.vote_average !== '' && (Number(values.vote_average) < 0 || Number(values.vote_average) > 10)) {
      nextErrors.vote_average = 'Rating must be between 0 and 10.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    try {
      await onSubmit({
        ...values,
        vote_average: Number(values.vote_average),
        genres: values.genres.split(',').map((genre) => genre.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      <TextField name="title" label="Title" value={values.title} onChange={handleChange} error={Boolean(errors.title)} helperText={errors.title} fullWidth />
      <TextField name="overview" label="Description" value={values.overview} onChange={handleChange} error={Boolean(errors.overview)} helperText={errors.overview} fullWidth multiline minRows={4} />
      <TextField name="posterUrl" label="Poster URL" value={values.posterUrl} onChange={handleChange} error={Boolean(errors.posterUrl)} helperText={errors.posterUrl} fullWidth />
      <TextField name="vote_average" label="Rating" type="number" value={values.vote_average} onChange={handleChange} error={Boolean(errors.vote_average)} helperText={errors.vote_average} fullWidth inputProps={{ min: 0, max: 10, step: 0.1 }} />
      <TextField name="release_date" label="Release Date" value={values.release_date} onChange={handleChange} fullWidth placeholder="2026-05-03" />
      <TextField name="genres" label="Genres" value={values.genres} onChange={handleChange} fullWidth placeholder="Action, Drama" />
      <Button type="submit" variant="contained" size="large" disabled={saving}>
        {saving ? 'Saving...' : submitLabel}
      </Button>
    </Stack>
  );
}
