import { Paper, Stack, Typography } from '@mui/material';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Paper sx={{ p: { xs: 3, md: 5 } }}>
        <Stack spacing={2}>
          <Typography variant="h3" component="h1" fontWeight={800}>
            {t('aboutTitle')}
          </Typography>
          <Typography color="text.secondary" fontSize={18}>
            {t('aboutOne')}
          </Typography>
          <Typography color="text.secondary">
            {t('aboutTwo')}
          </Typography>
        </Stack>
      </Paper>
    </PageContainer>
  );
}
