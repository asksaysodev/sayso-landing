export type PricingTier = {
  hours: number;
  price: number;
};

export type FounderPricingConfig = {
  launchWindow: string;
  tiers: PricingTier[];
};

export type IncludedProduct = {
  name: string;
  tag: string;
  description: string;
  /** Launch label for products that are not live yet, e.g. "January 2027". */
  launch?: string;
};


export type ComparisonColumn = {
  tag: string;
  title: string;
  bullets: string[];
  variant: 'now' | 'later';
};
