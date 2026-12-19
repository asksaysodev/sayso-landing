'use client';

/**
 * The /affiliate/ application form. The Sure Send "Sayso Affiliate Application"
 * form saves the applicant to the CRM (source "Affiliate Application"), then
 * Calendly opens with their email filled in so they can book the approval call.
 * The `persona-demo-form` class gives the embed the brand look (see globals.css).
 */
import SsFormEmbed, { type SsFormValues } from '@/components/landing/SsFormEmbed';
import { CALENDLY_DEMO_URL, calendlyUrlWithEmail, openCalendlyPopup } from '@/lib/calendly';

const AFFILIATE_FORM_EMBED_CODE = '4iPjGn7ZBcEc';

function openBooking({ email }: SsFormValues) {
  const url = calendlyUrlWithEmail(CALENDLY_DEMO_URL, email);
  // No user gesture here (the submit is async), so a new tab could be blocked;
  // without the Calendly script, send the visitor to the booking page instead.
  if (window.Calendly) openCalendlyPopup(url);
  else window.location.href = url;
}

export function AffiliateApplyForm() {
  return (
    <div className="rounded-[20px] bg-white p-6 shadow-card md:p-8">
      <SsFormEmbed
        id="affiliate-form"
        embedCode={AFFILIATE_FORM_EMBED_CODE}
        onSuccess={openBooking}
        className="persona-demo-form scroll-mt-6 text-left [&_.ss-form-wrapper]:p-0"
      />
      <p className="mt-3 text-center text-sm text-[#556B86]">
        Next: pick a time on the calendar for a short intro call.
      </p>
    </div>
  );
}
