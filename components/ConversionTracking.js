'use client';

import { useEffect } from 'react';
import { sendGAEvent } from '@next/third-parties/google';

// Sends one Google Analytics event per contact intent so you can see which
// buttons and pages bring enquiries (GA4 → Reports → Engagement → Events).
//   contact_click  method: whatsapp | email
//   cta_click      cta: hero_quote | header_quote | menu_quote | video_quote ...
// Successful form submissions send generate_lead from Contact.js.
function track(name, params) {
  try {
    sendGAEvent('event', name, { ...params, page_path: window.location.pathname });
  } catch { /* Analytics must never interfere with navigation. */ }
}

export default function ConversionTracking() {
  useEffect(() => {
    const onClick = event => {
      const link = event.target instanceof Element ? event.target.closest('a,[data-cta]') : null;
      if (!link) return;
      const cta = link.getAttribute('data-cta');
      if (cta) return track('cta_click', { cta });
      const href = link.getAttribute('href') || '';
      if (href.includes('wa.me/')) track('contact_click', { method: 'whatsapp' });
      else if (href.startsWith('mailto:')) track('contact_click', { method: 'email' });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
