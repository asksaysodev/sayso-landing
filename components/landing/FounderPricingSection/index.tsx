/**
 * FounderPricingSection composes the /founderpricing page, built from the
 * homepage section pattern (yellow label, headline with a grey second half):
 *   1. Header (h1)
 *   2. PricingTiers: the four Early Access plans
 *   3. IncludedProducts: every product, launch labels on upcoming ones
 *   4. LaunchComparison: Early Access now vs a la carte at launch
 *   5. CtaBlock: book a call
 *
 * Prices and the calls-per-hour ratio live in ./data.ts.
 */
import { SectionHead } from '../HomeShared/SectionHead';
import { soft, wrap } from '../HomeShared/styles';
import { PricingTiers } from './components/PricingTiers';
import { IncludedProducts } from './components/IncludedProducts';
import { LaunchComparison } from './components/LaunchComparison';
import { CtaBlock } from './components/CtaBlock';

export function FounderPricingSection() {
  return (
    <section className="bg-[#F4F4F5] pt-[120px] pb-16 md:pb-24">
      <div className={`${wrap} flex flex-col gap-20 md:gap-28`}>
        <div>
          <SectionHead
            as="h1"
            eyebrow="Early Access Pricing"
            title={
              <>
                One price for your whole team. <span className={soft}>Every product included.</span>
              </>
            }
          />
          <PricingTiers />
        </div>
        <IncludedProducts />
        <LaunchComparison />
        <CtaBlock />
      </div>
    </section>
  );
}
