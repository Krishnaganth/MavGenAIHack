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
  theme: dark,
  variables: {
    colorBackground: '#0b111b',
    colorForeground: '#f8fafc',
    colorMutedForeground: '#94a3b8',
    colorNeutral: '#e2e8f0',
    colorInput: '#080d16',
    colorInputForeground: '#f8fafc',
    colorPrimary: '#06b6d4',
    colorPrimaryForeground: '#06101a',
    colorDanger: '#ef4444',
    borderRadius: '6px',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  elements: {
    rootBox: { width: '100%' },
    cardBox: { width: '100%', boxShadow: 'none', border: 'none' },
    card: { backgroundColor: 'transparent', boxShadow: 'none', border: 'none', padding: '12px 6px' },
    headerTitle: { color: '#f8fafc' },
    headerSubtitle: { color: '#94a3b8' },
    formFieldLabel: { color: '#cbd5e1' },
    formFieldInput: {
      backgroundColor: '#080d16',
      color: '#f8fafc',
      border: '1px solid #26344b',
    },
    dividerText: { color: '#94a3b8' },
    socialButtonsBlockButton: {
      backgroundColor: '#131d2e',
      border: '1px solid #2b3b54',
      color: '#f8fafc',
    },
    socialButtonsBlockButtonText: { color: '#f8fafc', fontWeight: 600 },
    footerAction: { display: 'none' },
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
