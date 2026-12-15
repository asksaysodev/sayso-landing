/**
 * BlogInlineCTA: a compact call to action placed after a post's second paragraph.
 * Opt-in per post via the `ctaVariant` frontmatter field; the copy and destination
 * match the post type, so the product mention reads as a natural next step.
 * Shares the BlogCtaCard shell with BlogInArticleCTA.
 */
import type { BlogCtaVariant } from '@/lib/blog';
import { BlogCtaCard } from './BlogCtaCard';
import { Button } from '@/components/ui/Button';

const VARIANTS: Record<BlogCtaVariant, { heading: string; body: string; label: string; href: string }> = {
  script: {
    heading: 'See your script on screen during the call',
    body: 'Sayso shows your scripts and objection responses in real time as the conversation moves.',
    label: 'See Playbook',
    href: '/products/playbook/',
  },
  coaching: {
    heading: 'Get coaching during the call',
    body: 'Sayso shows live prompts and objection responses on screen while you talk, and works alongside any coaching program.',
    label: 'See how it compares',
    href: '/why-sayso/',
  },
  leads: {
    heading: 'See your next question while the lead is talking',
    body: 'Sayso suggests the next question on screen in real time and prompts the appointment ask.',
    label: 'See real-time guidance',
    href: '/products/cue/',
  },
  prospecting: {
    heading: 'End every prospecting call with a next step',
    body: 'Sayso shows live prompts on screen as you talk, including when to ask for the appointment.',
    label: 'See real-time guidance',
    href: '/products/cue/',
  },
  team: {
    heading: 'Coach every agent without listening in on every call',
    body: 'Sayso gives each agent live prompts during their calls and writes call notes for you to review.',
    label: 'See Sayso for team leaders',
    href: '/for/team-leaders/',
  },
  map: {
    heading: 'Find similar homes for any address',
    body: 'Sayso Map finds similar homes for sale near any address and builds a Comp Report you can text to your client.',
    label: 'Try Sayso Map',
    href: 'https://map.asksayso.com',
  },
  composer: {
    heading: 'Get a call script written for your lead',
    body: 'Sayso Composer asks six questions about your lead and writes a one-page call script with coaching notes.',
    label: 'Try Sayso Composer',
    href: 'https://composer.asksayso.com',
  },
};

export function BlogInlineCTA({ variant }: { variant: BlogCtaVariant }) {
  const v = VARIANTS[variant];
  return (
    <BlogCtaCard as="aside">
      <div className="px-6 py-7 md:px-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
        <div className="flex-1 text-center md:text-left">
          <p className="font-hero font-extrabold tracking-[-0.01em] text-lg md:text-xl text-white leading-snug mb-2">{v.heading}</p>
          <p className="text-sm text-white font-sans">{v.body}</p>
        </div>
        <Button href={v.href} variant="secondary" className="shrink-0 self-center" data-analytics-id={`cta-inline-blog-${variant}`}>
          {v.label} &rarr;
        </Button>
      </div>
    </BlogCtaCard>
  );
}
