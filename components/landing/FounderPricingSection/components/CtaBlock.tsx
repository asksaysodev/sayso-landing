/**
 * Closing CTA block. Dark navy panel with the lock-in pitch and a button
 * that opens the Sayso demo calendar in the on-page popup (so bookings are tracked).
 */
'use client';

import { useDemoCalendar } from '@/app/context/landing/DemoCalendarContext';
import { Button } from '@/components/ui/Button';
import { headingOnNavy, navyPanel } from '../styles';

export function CtaBlock() {
  const { openDemoCalendar } = useDemoCalendar();
  return (
    <section className={`${navyPanel} mx-auto w-full max-w-[1000px] p-8 md:p-10 text-center`}>
      <h2 className={`mb-6 ${headingOnNavy}`}>Lock in Early Access Pricing</h2>
      <Button onClick={openDemoCalendar} variant="secondary" data-analytics-id="cta-book-call-founder-pricing">
        Book a call
      </Button>
      <p className="text-xs md:text-sm text-white/70 mt-4">
        Questions on team pricing? Email{' '}
        <a href="mailto:kuvaal@asksayso.com" className="text-[#FFDE59] hover:underline">
          kuvaal@asksayso.com
        </a>
      </p>
    </section>
  );
}
