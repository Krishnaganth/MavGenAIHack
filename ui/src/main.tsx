import { ClerkProvider } from '@clerk/clerk-react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const CLERK_PUBLISHABLE_KEY = (
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined
)?.trim();

const clerkAppearance = {
  variables: {
    colorBackground: '#0b111b',
    colorInputBackground: '#080d16',
    colorInputText: '#f8fafc',
    colorText: '#e2e8f0',
    colorTextSecondary: '#94a3b8',
    colorPrimary: '#06b6d4',
    colorDanger: '#ef4444',
    borderRadius: '5px',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
};

const rootEl = document.getElementById('root')!;

createRoot(rootEl).render(
  <StrictMode>
    {CLERK_PUBLISHABLE_KEY ? (
      <ClerkProvider
        publishableKey={CLERK_PUBLISHABLE_KEY}
        appearance={clerkAppearance}
      >
        <App clerkEnabled />
      </ClerkProvider>
    ) : (
      <App clerkEnabled={false} />
    )}
  </StrictMode>
);
