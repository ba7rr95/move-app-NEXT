import { Link as RouterLink } from 'react-router-dom';
import { Button, Stack, Typography } from '@mui/material';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h2" component="h1" fontWeight={800}>
          {t('pageNotFound')}
        </Typography>
        <Typography color="text.secondary">{t('pageNotFoundIntro')}</Typography>
        <Button component={RouterLink} to="/" variant="contained">
          {t('goHome')}
        </Button>
      </Stack>
    </PageContainer>
  );
}
