import { useRouter } from 'next/router';
import { AppBar, Avatar, Button, Container, Stack, Toolbar, Typography } from '@mui/material';
import { useAuth } from './AuthContext';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Movies', href: '/movies' },
  { label: 'Favorites', href: '/favorites' },
  { label: 'Watchlist', href: '/watchlist' },
  { label: 'Add Movie', href: '/add-movie' },
];

export default function Navbar() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, py: { xs: 1, sm: 0 } }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1 }}>
            <Typography variant="h6" fontWeight={800}>
              MovieVerse
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', justifyContent: 'flex-end', alignItems: 'center' }}>
            {links.map((link) => {
              const active = router.pathname === link.href;
              return (
                <Button
                  key={link.href}
                  onClick={() => router.push(link.href)}
                  color={active ? 'primary' : 'inherit'}
                  variant={active ? 'contained' : 'text'}
                  sx={{ boxShadow: 'none', '&:hover': { boxShadow: 'none' } }}
                >
                  {link.label}
                </Button>
              );
            })}
            {isAuthenticated ? (
              <>
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>{user.name.charAt(0)}</Avatar>
                <Button color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button color={router.pathname === '/login' ? 'primary' : 'inherit'} onClick={() => router.push('/login')}>
                  Login
                </Button>
                <Button variant="contained" onClick={() => router.push('/register')}>
                  Register
                </Button>
              </>
            )}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
