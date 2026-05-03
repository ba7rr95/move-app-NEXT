import { Card, CardContent, Grid, Skeleton, Stack } from '@mui/material';

export default function MovieSkeletonGrid({ count = 8 }) {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }, (_, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Card sx={{ height: '100%' }}>
            <Skeleton variant="rectangular" sx={{ aspectRatio: '2 / 3' }} />
            <CardContent>
              <Stack spacing={1}>
                <Skeleton variant="text" width="80%" height={28} />
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="70%" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
