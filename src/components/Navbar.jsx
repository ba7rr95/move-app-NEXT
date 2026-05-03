import { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuIcon from '@mui/icons-material/Menu';
import MovieIcon from '@mui/icons-material/Movie';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useThemeMode } from '../context/ThemeContext.jsx';

const links = [
  { labelKey: 'navHome', path: '/' },
  { labelKey: 'navMovies', path: '/movies' },
  { labelKey: 'navFavorites', path: '/favorites' },
  { labelKey: 'navWatchlist', path: '/watchlist' },
  { labelKey: 'navAddMovie', path: '/add-movie' },
  { labelKey: 'navAbout', path: '/about' },
  { labelKey: 'navContact', path: '/contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { mode, toggleTheme } = useThemeMode();
  const { language, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navButtons = (
    <>
      {links.map((link) => (
        <Button
          key={link.path}
          color={isActivePath(link.path) ? 'primary' : 'inherit'}
          component={RouterLink}
          to={link.path}
          variant={isActivePath(link.path) ? 'contained' : 'text'}
          sx={{
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          }}
        >
          {t(link.labelKey)}
        </Button>
      ))}
    </>
  );

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1} component={RouterLink} to="/">
            <MovieIcon color="primary" />
            <Typography variant="h6" fontWeight={800}>
              MovieVerse
            </Typography>
          </Stack>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, ml: 3 }}>{navButtons}</Box>

          <Box sx={{ flexGrow: 1 }} />

          <Tooltip title={t('toggleTheme', { mode: mode === 'dark' ? t('light') : t('dark') })}>
            <IconButton color="inherit" onClick={toggleTheme} aria-label="toggle theme">
              {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>

          <Tooltip title={t('toggleLanguage')}>
            <Button color="inherit" onClick={toggleLanguage} sx={{ minWidth: 44, fontWeight: 800 }}>
              {language === 'ar' ? 'EN' : 'AR'}
            </Button>
          </Tooltip>

          <Stack direction="row" alignItems="center" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {isAuthenticated ? (
              <>
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>{user.name.charAt(0)}</Avatar>
                <Typography variant="body2">{user.name}</Typography>
                <Tooltip title={t('logout')}>
                  <IconButton color="inherit" onClick={handleLogout} aria-label="logout">
                    <LogoutIcon />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <>
                <Button component={RouterLink} to="/login" color="inherit">
                  {t('login')}
                </Button>
                <Button component={RouterLink} to="/register" variant="contained">
                  {t('register')}
                </Button>
              </>
            )}
          </Stack>

          <IconButton
            color="inherit"
            aria-label="open navigation"
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, p: 2 }} role="presentation">
          <Typography variant="h6" fontWeight={800} sx={{ mb: 1 }}>
            MovieVerse
          </Typography>
          <List>
            {links.map((link) => (
              <ListItemButton
                key={link.path}
                component={RouterLink}
                to={link.path}
                selected={isActivePath(link.path)}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={t(link.labelKey)} />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 1 }} />
          {isAuthenticated ? (
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                {t('loggedInAs', { name: user.name })}
              </Typography>
              <Button startIcon={<LogoutIcon />} onClick={handleLogout} variant="outlined">
                {t('logout')}
              </Button>
            </Stack>
          ) : (
            <Stack spacing={1}>
              <Button component={RouterLink} to="/login" onClick={() => setDrawerOpen(false)}>
                {t('login')}
              </Button>
              <Button component={RouterLink} to="/register" variant="contained" onClick={() => setDrawerOpen(false)}>
                {t('register')}
              </Button>
            </Stack>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}
