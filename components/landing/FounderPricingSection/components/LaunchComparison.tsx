/**
 * Early Access now vs a la carte at hard launch. Two cards side by side on
 * md+, stacked on mobile.
 */
import { LAUNCH_COMPARISON } from '../data';
import type { ComparisonColumn } from '../types';
import { SectionHead } from '../../HomeShared/SectionHead';
import { label, panel, soft } from '../../HomeShared/styles';

function ComparisonCard({ column }: { column: ComparisonColumn }) {
  const isLater = column.variant === 'later';
  return (
    <div className={`${panel} p-6 md:p-7 ${isLater ? '!bg-[#1D4871] text-white' : ''}`}>
      <span className={isLater ? `${label} !text-[#B9C6D6]` : label}>{column.tag}</span>
      <h3 className={`mt-2 mb-3 font-hero text-[22px] font-bold ${isLater ? 'text-white' : 'text-[#10233A]'}`}>{column.title}</h3>
      <ul className="space-y-2">
        {column.bullets.map((b) => (
          <li key={b} className={`text-sm md:text-[15px] leading-relaxed ${isLater ? 'text-white/90' : 'text-[#556B86]'}`}>
            • {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LaunchComparison() {
  return (
    <section>
      <SectionHead
        eyebrow="Hard launch"
        title={
          <>
            Lock in your price <span className={soft}>before it changes.</span>
          </>
        }
      />
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-2">
        {LAUNCH_COMPARISON.map((c) => (
          <ComparisonCard key={c.tag} column={c} />
        ))}
      </div>
    </section>
  );
}
