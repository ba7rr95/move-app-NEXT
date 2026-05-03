import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CustomThemeProvider } from './context/ThemeContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { MovieProvider } from './context/MovieContext.jsx';
import { CollectionProvider } from './context/CollectionContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CustomThemeProvider>
        <CssBaseline />
        <LanguageProvider>
          <ToastProvider>
            <AuthProvider>
              <MovieProvider>
                <CollectionProvider>
                  <App />
                </CollectionProvider>
              </MovieProvider>
            </AuthProvider>
          </ToastProvider>
        </LanguageProvider>
      </CustomThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
