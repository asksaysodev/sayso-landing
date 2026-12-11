import type { ComparisonColumn, FounderPricingConfig, IncludedProduct } from './types';

/**
 * Edit pricing here. Change a number and the plan cards update.
 *   hours        conversation hours per month included in the plan
 *   price        monthly price in USD (no commas)
 */
export const FOUNDER_PRICING_CONFIG: FounderPricingConfig = {
  launchWindow: 'expected spring 2027',
  tiers: [
    { hours: 150, price: 369 },
    { hours: 225, price: 519 },
    { hours: 450, price: 999 },
    { hours: 700, price: 1449 },
  ],
};

export const INCLUDED_PRODUCTS: IncludedProduct[] = [
  { name: 'Cue', tag: 'Real-Time Coaching', description: 'What to say next, live on the call.' },
  { name: 'Smart Capture', tag: 'Structured Notes', description: 'Call notes sorted into LPMAMA, ready for your CRM.' },
  { name: 'Pulse', tag: 'Live Market Data', description: 'Prices, days on market and inventory, mid-call.' },
  { name: 'Playbook', tag: 'Custom Scripts', description: 'Your scripts on screen next to Cue.' },
  { name: 'Sayso Map', tag: 'Comp Reports', description: 'A Comp Report for any address, ready to text or email.' },
  { name: 'Composer', tag: 'Script Writer', description: 'A one-page prospecting script in about 60 seconds.' },
  { name: 'Real Play', tag: 'AI Roleplay', description: 'Roleplay a lead with AI before you dial.', launch: 'January 2027' },
  { name: 'Bailey Coach', tag: 'Post-Call Coaching', description: 'Reviews every call and coaches the agent after.', launch: 'January 2027' },
];

export const LAUNCH_COMPARISON: ComparisonColumn[] = [
  {
    tag: 'Early Access · now',
    title: 'One price, one org',
    variant: 'now',
    bullets: ['One price for the whole team', 'Every product included, new ones too', 'Your rate locked for life'],
  },
  {
    tag: 'A la carte · spring 2027',
    title: 'Buy it by the product',
    variant: 'later',
    bullets: ['Each product priced on its own', 'Higher prices to match the market'],
  },
];
