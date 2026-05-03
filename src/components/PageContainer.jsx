import { Container } from '@mui/material';

export default function PageContainer({ children, sx }) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 }, ...sx }}>
      {children}
    </Container>
  );
}
