import { ClerkProvider } from '@clerk/react';
import { dark } from '@clerk/themes';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const CLERK_PUBLISHABLE_KEY = (
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined
)?.trim();

const clerkAppearance = {
  baseTheme: dark,
  variables: {
    colorBackground: '#0b111b',
    colorInputBackground: '#080d16',
    colorInputText: '#f8fafc',
    colorText: '#f8fafc',
    colorTextSecondary: '#94a3b8',
    colorPrimary: '#06b6d4',
    colorDanger: '#ef4444',
    borderRadius: '6px',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  elements: {
    rootBox: { width: '100%' },
    cardBox: { width: '100%', boxShadow: 'none', border: 'none' },
    card: { backgroundColor: 'transparent', boxShadow: 'none', border: 'none', padding: '12px 6px' },
    socialButtonsBlockButton: {
      backgroundColor: '#131d2e',
      border: '1px solid #2b3b54',
      color: '#f8fafc',
    },
    socialButtonsBlockButtonText: { color: '#f8fafc', fontWeight: 600 },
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
