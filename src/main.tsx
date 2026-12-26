import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import {reservationSlug} from './reservation/logic.ts';
import './index.css';

// Two separate pages share this entry: the marketing site, and a hotel's reservation
// page (/reservation/<slug>), which guests open on their phones. Each loads only its own
// code, so the reservation page stays light and runs without the marketing site's
// language switcher or tracking.
const App = lazy(() => import('./App.tsx'));
const ReservationPage = lazy(() => import('./reservation/ReservationPage.tsx'));
const slug = reservationSlug(window.location.pathname);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>{slug === null ? <App /> : <ReservationPage slug={slug} />}</Suspense>
  </StrictMode>,
);
