'use client';

/**
 * Early Access price: one plan card at a time. Swipe the card (it follows the
 * finger), tap the arrows, or tap a dot to move between plans. Each card shows
 * the monthly price, hours and cost per conversation hour.
 * Edit the plans in ../data.ts.
 */
import { useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FOUNDER_PRICING_CONFIG } from '../data';
import { panel } from '../../HomeShared/styles';

const { tiers } = FOUNDER_PRICING_CONFIG;

/** How far a swipe must travel, in px, to move to the next plan. */
const SWIPE_THRESHOLD = 40;

const arrow =
  'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#1D4871] shadow-[0_1px_2px_rgba(16,35,58,0.06),0_8px_20px_-10px_rgba(16,35,58,0.35)] ring-1 ring-[rgba(16,35,58,0.12)] transition-opacity disabled:opacity-30 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#2367EE]';

function formatNumber(n: number) {
  return n.toLocaleString('en-US');
}

export function PricingTiers() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const startX = useRef<number | null>(null);

  const go = (i: number) => setIndex(Math.max(0, Math.min(tiers.length - 1, i)));

  const onTouchStart = (e: TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.touches[0].clientX - startX.current;
    // Resist at the ends so the first and last plan feel anchored.
    const atEdge = (index === 0 && dx > 0) || (index === tiers.length - 1 && dx < 0);
    setDrag(atEdge ? dx / 3 : dx);
  };
  const onTouchEnd = () => {
    if (drag <= -SWIPE_THRESHOLD) go(index + 1);
    else if (drag >= SWIPE_THRESHOLD) go(index - 1);
    startX.current = null;
    setDrag(0);
  };

  return (
    <div className="mx-auto max-w-[480px]">
      <div
        className="overflow-hidden rounded-[20px] p-1"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel"
        aria-label="Early Access plans"
      >
        <div
          className={`flex ${drag === 0 ? 'transition-transform duration-300 ease-out' : ''}`}
          style={{ transform: `translateX(calc(${-index * 100}% + ${drag}px))` }}
        >
          {tiers.map((t, i) => (
            <div
              key={t.hours}
              className="w-full shrink-0 px-1"
              aria-hidden={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${tiers.length}`}
            >
              <div className={`${panel} p-6 text-center md:p-8`}>
                <div className="font-hero text-[52px] font-extrabold leading-none tracking-[-0.03em] text-[#10233A] tabular-nums md:text-[64px]">
                  ${formatNumber(t.price)}
                  <span className="ml-1 whitespace-nowrap text-base font-semibold tracking-normal text-[#556B86] md:text-lg">/ month</span>
                </div>
                <div className="mt-5 border-t border-[rgba(16,35,58,0.1)] pt-4 text-sm text-[#556B86] md:text-base">
                  {t.hours} hrs/mo · ${(t.price / t.hours).toFixed(2)} per hour
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" className={arrow} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous plan">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex gap-2" role="group" aria-label="Choose a plan">
          {tiers.map((t, i) => (
            <button
              key={t.hours}
              type="button"
              onClick={() => go(i)}
              aria-label={`${t.hours} hours a month`}
              aria-current={i === index}
              data-analytics-id={`founder-pricing-plan-${t.hours}`}
              className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#2367EE] ${
                i === index ? 'w-6 bg-[#2367EE]' : 'w-2.5 bg-[#C9D3DC] hover:bg-[#9FB0C2]'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          className={arrow}
          onClick={() => go(index + 1)}
          disabled={index === tiers.length - 1}
          aria-label="Next plan"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
