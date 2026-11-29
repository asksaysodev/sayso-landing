/**
 * ValuePropsSection
 *
 * The "3 boxes" block: a section heading plus three value-prop cards.
 * Content is driven by the partner entry so each page can tune its messaging.
 */
import Carousel from '@/components/ui/Carousel';
import { panel, section, wash } from '@/components/landing/HomeShared/styles';
import type { PartnerIntegrationEntry } from '@/lib/content/partner-integrations/types';
import { renderInlineMarkdown } from '@/lib/utils/render-inline-markdown';

interface ValuePropsSectionProps {
  entry: PartnerIntegrationEntry;
}

export function ValuePropsSection({ entry }: ValuePropsSectionProps) {
  return (
    <section className={`${wash} ${section}`}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-balance font-hero font-extrabold text-[clamp(30px,4.5vw,46px)] leading-[1.1] tracking-[-0.03em] text-[#10233A] mb-4">
            {entry.valuePropsHeading}
          </h2>
          <p className="text-base md:text-lg text-[#556B86] leading-relaxed font-sans">
            {renderInlineMarkdown(entry.valuePropsSubheading)}
          </p>
        </div>

        <Carousel label={entry.valuePropsHeading} itemName="card" trackClassName="grid grid-cols-3 gap-6">
          {entry.valueProps.map((prop, index) => (
            <div
              key={prop.title}
              className={`${panel} p-6 md:p-7`}
            >
              <span aria-hidden="true" className="mb-4 inline-grid h-10 w-10 place-items-center rounded-full bg-[#1D4871] font-hero text-base font-bold text-white">
                {index + 1}
              </span>
              <h3 className="font-hero font-bold text-lg md:text-xl text-[#10233A] mb-2 leading-snug">
                {prop.title}
              </h3>
              <p className="text-[#1D4871]/70 text-sm md:text-base leading-relaxed font-sans">
                {prop.body}
              </p>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
