import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { EasterEggProvider } from './context/EasterEggProvider';
import { SmoothScrollProvider } from './context/SmoothScrollProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <EasterEggProvider>
        <SmoothScrollProvider>
          <App />
        </SmoothScrollProvider>
      </EasterEggProvider>
    </BrowserRouter>
  </StrictMode>
);
