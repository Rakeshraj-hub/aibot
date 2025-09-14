import { Outlet } from 'react-router-dom';
import ThemeContext from './theme/ThemeContext';

import { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { getThemePalette } from './theme/ThemePalette';
import { Grid } from '@mui/material';
import './App.css';

function App() {
  const [mode, setMode] = useState(localStorage.getItem('theme') || 'light');
  const [chat, setChat] = useState([]);
  const [menuOpen, setMenuOpen] = useState(true);


  const theme = useMemo(
    () => createTheme(getThemePalette(mode)),
    [mode]
  ); 

  
  useEffect(() => {
    localStorage.setItem('theme', mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Grid container sx={{ background: 'linear-gradient(rgba(215, 199, 244, 0.2), rgba(151, 133, 186, 0.2))' }}>
          <Grid item xs={12} md={2.5}
            sx={{
              bgcolor: 'primary.light',
              width: { xs: '70%', md: '250px' },
              position: { xs: 'fixed', md: 'fixed' },
              height: '100vh',
              zIndex: 9999,
              boxShadow: 1,
              transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)',
              transition: 'transform 400ms ease'
            }}
          >
            <Sidebar
              context={{ chat, setChat, handleCloseMenu: () => setMenuOpen(false) }}
            />
          </Grid>

          <Grid item xs={12} md={9.5} className="content">
            <Outlet context={{ chat, setChat, handleOpenMenu: () => setMenuOpen(true) }} />
            </Grid>

        </Grid>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;