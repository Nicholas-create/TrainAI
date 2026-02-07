import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { OnboardingProvider } from './context/OnboardingContext';
import SkipNav from './components/SkipNav';
import App from './App';
import './styles/global.css';
import './styles/components.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <OnboardingProvider>
        <SkipNav />
        <main id="main-content">
          <App />
        </main>
      </OnboardingProvider>
    </BrowserRouter>
  </StrictMode>
);
