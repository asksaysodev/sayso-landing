/**
 * Calendly booking integration helpers.
 *
 * The Sayso demo booking flow runs on Calendly. The widget script and styles
 * are loaded once globally in the root layout, so callers only need the URL and
 * the popup helper below.
 */

export const CALENDLY_DEMO_URL =
  'https://calendly.com/asksayso/demo?hide_gdpr_banner=1';

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

/** Calendly event the demo request forms (persona pages, /request-demo) book into. */
export const CALENDLY_REQUEST_DEMO_URL = 'https://calendly.com/asksayso/request-demo?hide_gdpr_banner=1';

// Slug of the Calendly event most recently opened on this page (e.g. "demo",
// "request-demo"), so the booking event can say which one was booked.
let lastEventSlug: string | null = null;

/** Remembers which Calendly event a widget was opened for. */
export function noteCalendlyEvent(url: string): void {
  const m = url.match(/calendly\.com\/[^/]+\/([^/?#]+)/);
  if (m) lastEventSlug = m[1];
}

/** The Calendly event most recently opened on this page, if any. */
export function lastCalendlyEvent(): string | null {
  return lastEventSlug;
}

/** A Calendly booking URL with the visitor's email already filled in. */
export function calendlyUrlWithEmail(url: string, email?: string): string {
  return email ? `${url}${url.includes('?') ? '&' : '?'}email=${encodeURIComponent(email)}` : url;
}

// ---------------------------------------------------------------------------
// Preloaded demo popup
//
// Opening Calendly from scratch takes ~2.7s (the booking app plus an
// availability fetch). So a few seconds after the page loads (and only once the
// visitor has allowed any non-essential cookies, see CalendlyBookingTracker) we
// build the demo popup hidden, with the same markup and URL Calendly's own widget uses (styled
// by widget.css), and "Book a demo" just reveals it.
//
// Side effect: Calendly's GA4 "invitee_event_type_page" now fires for every
// visitor who stays a few seconds, so it no longer means someone opened the
// calendar. The weekly Piper report uses our own book_demo_click instead.
// ---------------------------------------------------------------------------

const CALENDLY_CSS_URL = 'https://assets.calendly.com/assets/external/widget.css';

/**
 * Adds Calendly's stylesheet to the page once. It is not in the root layout's
 * <head> because a third-party stylesheet there blocks the first paint on every
 * page. The popup, the preloaded popup and the inline embed call this before
 * they render, and the layout loads it after the page's load event.
 */
export function loadCalendlyStyles(): void {
  if (typeof document === 'undefined' || document.getElementById('calendly-css')) return;
  const link = document.createElement('link');
  link.id = 'calendly-css';
  link.rel = 'stylesheet';
  link.href = CALENDLY_CSS_URL;
  document.head.appendChild(link);
}

/** Pages that embed Calendly themselves, book a different event, or (/contact) only open it on click. */
const NO_PRELOAD_PATHS = ['/demo', '/request-demo', '/contact'];
const PRELOAD_DELAY_MS = 3000;

type Preloaded = { overlay: HTMLDivElement; iframe: HTMLIFrameElement; url: string; used: boolean; open: boolean };

// Hidden popups, keyed by the exact booking URL they were built for: the demo
// popup (built a few seconds after load) and at most one form popup (built
// while a visitor fills in a form that opens Calendly on submit).
const preloadedPopups = new Map<string, Preloaded>();
let formPopupUrl: string | null = null;

// Hidden with opacity 0 (not display:none or visibility:hidden) so the browser
// keeps rendering the Calendly iframe in the background; both of those defer
// Calendly's render until the popup is shown. pointer-events:none keeps the
// invisible overlay from catching clicks.
function setPreloadedVisible(p: Preloaded, visible: boolean): void {
  p.open = visible;
  const { style } = p.overlay;
  style.opacity = visible ? '' : '0';
  style.pointerEvents = visible ? '' : 'none';
  p.overlay.setAttribute('aria-hidden', visible ? 'false' : 'true');
  document.body.style.overflow = visible ? 'hidden' : '';
}

// UTM tags on every popup booking (and the new-tab fallback), so Calendly's GA4 events (invitee_meeting_scheduled)
// show "website / popup" instead of Direct and can be told apart from cold email links.
const POPUP_UTM = 'utm_source=website&utm_medium=popup';

function popupUrl(url: string): string {
  // hide_event_type_details=1 drops Calendly's left info panel so the popup is
  // just the calendar: narrower and far less internal scrolling. Applied to the
  // popup only; full-page surfaces (the /demo inline embed and the new-tab
  // fallback) keep the event details for context.
  return `${url}${url.includes('?') ? '&' : '?'}hide_event_type_details=1&${POPUP_UTM}`;
}

function preloadedSrc(url: string): string {
  const u = new URL(popupUrl(url));
  u.searchParams.set('embed_domain', window.location.host);
  u.searchParams.set('embed_type', 'PopupText');
  return u.toString();
}

function hidePreloaded(p: Preloaded): void {
  setPreloadedVisible(p, false);
  // After a booking the iframe shows the confirmation; start fresh next time.
  if (p.used) {
    p.iframe.src = preloadedSrc(p.url);
    p.used = false;
  }
}

let listenersAdded = false;

function addGlobalListeners(): void {
  if (listenersAdded) return;
  listenersAdded = true;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    preloadedPopups.forEach((p) => { if (p.open) hidePreloaded(p); });
  });
  window.addEventListener('message', (e) => {
    if (e.origin !== 'https://calendly.com' ||
        (e.data as { event?: string } | null)?.event !== 'calendly.event_scheduled') return;
    preloadedPopups.forEach((p) => { if (e.source === p.iframe.contentWindow) p.used = true; });
  });
}

function buildPreloaded(url: string): void {
  if (preloadedPopups.has(url)) return;
  loadCalendlyStyles();
  addGlobalListeners();
  const overlay = document.createElement('div');
  overlay.className = 'calendly-overlay';
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML =
    '<div class="calendly-close-overlay"></div>' +
    '<div class="calendly-popup"><div class="calendly-popup-content">' +
    '<div class="calendly-spinner"><div class="calendly-bounce1"></div><div class="calendly-bounce2"></div><div class="calendly-bounce3"></div></div>' +
    '</div></div>' +
    '<div class="calendly-popup-close" role="button" aria-label="Close" tabindex="0"></div>';

  const iframe = document.createElement('iframe');
  iframe.src = preloadedSrc(url);
  iframe.width = '100%';
  iframe.height = '100%';
  iframe.setAttribute('frameborder', '0');
  iframe.title = 'Select a Date & Time - Calendly';
  overlay.querySelector('.calendly-popup-content')?.appendChild(iframe);

  const p: Preloaded = { overlay, iframe, url, used: false, open: false };
  overlay.querySelector('.calendly-close-overlay')?.addEventListener('click', () => hidePreloaded(p));
  overlay.querySelector('.calendly-popup-close')?.addEventListener('click', () => hidePreloaded(p));

  document.body.appendChild(overlay);
  preloadedPopups.set(url, p);
}

/**
 * Builds the hidden demo popup a few seconds after load, once the page is idle.
 * Called from CalendlyBookingTracker after consent; safe to call more than once.
 */
export function preloadDemoPopup(): void {
  if (typeof window === 'undefined' || preloadedPopups.has(CALENDLY_DEMO_URL)) return;
  if (NO_PRELOAD_PATHS.some((p) => window.location.pathname.startsWith(p))) return;
  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 0);
  const start = () => setTimeout(() => idle(() => buildPreloaded(CALENDLY_DEMO_URL)), PRELOAD_DELAY_MS);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

/**
 * Starts loading the popup a form will open on submit, while the visitor is
 * still filling it in, so the calendar is ready when they finish. Call it again
 * with the final URL (e.g. once the email is known); the previous form popup is
 * replaced. openCalendlyPopup(url) with the same URL then shows it instantly.
 */
export function prepareCalendlyPopup(url: string): void {
  if (typeof window === 'undefined' || url === formPopupUrl || url === CALENDLY_DEMO_URL) return;
  const old = formPopupUrl ? preloadedPopups.get(formPopupUrl) : undefined;
  if (old && !old.open) {
    old.overlay.remove();
    preloadedPopups.delete(old.url);
  }
  formPopupUrl = url;
  buildPreloaded(url);
}

/**
 * Open the Calendly booking flow in a centered popup overlay.
 *
 * A popup preloaded for this exact URL (the demo popup, or one a form prepared)
 * is shown instantly. Other URLs go through Calendly's widget. If the Calendly
 * script has not finished loading yet, fall back to opening the booking page in
 * a new tab so the click is never a dead end.
 */
export function openCalendlyPopup(url: string = CALENDLY_DEMO_URL): void {
  if (typeof window === 'undefined') return;
  noteCalendlyEvent(url);
  loadCalendlyStyles();

  const ready = preloadedPopups.get(url);
  if (ready) {
    setPreloadedVisible(ready, true);
    (ready.overlay.querySelector('.calendly-popup-close') as HTMLElement | null)?.focus();
    return;
  }

  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: popupUrl(url) });
    return;
  }

  window.open(`${url}${url.includes('?') ? '&' : '?'}${POPUP_UTM}`, '_blank', 'noopener,noreferrer');
}
