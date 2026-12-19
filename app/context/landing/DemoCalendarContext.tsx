'use client';

import { createContext, useContext, useCallback } from 'react';
import { openCalendlyPopup } from '@/lib/calendly';

// Mac and Windows users sign up and download through the same web app flow.
const SIGNUP_URL = 'https://app.asksayso.com/login?signup=true';

interface IDemoCalendarContext {
    openDemoCalendar: () => void;
    /** Opens signup and download in a new tab. */
    openSignup: () => void;
}

const DemoCalendarContext = createContext<IDemoCalendarContext | null>(null);

export function DemoCalendarProvider({ children }: { children: React.ReactNode }) {
  // "Book a Demo" now opens Calendly in a popup overlay (replaces the old
  // Google Calendar iframe modal). See lib/calendly.ts.
  const openDemoCalendar = useCallback(() => openCalendlyPopup(), []);
  const openSignup = useCallback(() => window.open(SIGNUP_URL, '_blank', 'noopener'), []);

  return (
    <DemoCalendarContext.Provider value={{ openDemoCalendar, openSignup }}>
      {children}
    </DemoCalendarContext.Provider>
  );
}

export function useDemoCalendar() {
  const context = useContext(DemoCalendarContext);
  if (!context) throw new Error('useDemoCalendar must be used within DemoCalendarProvider');
  return context;
}
