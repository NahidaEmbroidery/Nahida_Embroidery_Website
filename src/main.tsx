import { createRoot } from 'react-dom/client';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import App from './App.tsx';
import { nahidaTheme } from './theme/muiTheme';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StyledEngineProvider enableCssLayer>
    <ThemeProvider theme={nahidaTheme}>
      <App />
    </ThemeProvider>
  </StyledEngineProvider>
);
