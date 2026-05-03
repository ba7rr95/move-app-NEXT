import { useRouter } from 'next/router';
import { Box, Button, Container, Stack, Typography } from '@mui/material';

export default function Home() {
  const router = useRouter();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: 'calc(100vh - 72px)',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Typography variant="h2" component="h1" fontWeight={800}>
            MovieVerse
          </Typography>
          <Typography variant="h6" color="text.secondary" maxWidth={560}>
            Discover movies, add your own recommendations, and keep favorites and watchlists saved in a real MongoDB database.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => router.push('/movies')}
          >
            Browse Movies
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
