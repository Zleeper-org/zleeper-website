import { StrictMode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import './switch.css';
import { SwitchPage } from './SwitchPage';

// Entry for /alternatif-channel-manager-hotel: its own small bundle, without the main
// site's router, language switcher or blog code.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SwitchPage />
    {/* Vercel Web Analytics: page views, no cookies. */}
    <Analytics />
  </StrictMode>,
);
