/**
 * Every Sayso product as a compact grid, one line each, with a pill on the
 * ones that are not live yet. 2 columns on mobile, 4 on md+.
 */
import { INCLUDED_PRODUCTS } from '../data';
import type { IncludedProduct } from '../types';
import { SectionHead } from '../../HomeShared/SectionHead';
import { panel, pill, soft } from '../../HomeShared/styles';

function ProductCard({ product }: { product: IncludedProduct }) {
  return (
    <div className={`${panel} p-4 md:p-5`}>
      <div className="font-hero text-base md:text-lg font-bold leading-tight text-[#10233A]">{product.name}</div>
      <p className="mt-1 text-[13px] md:text-sm text-[#556B86] leading-snug">{product.description}</p>
      {product.launch && <span className={`mt-3 ${pill}`}>{product.launch}</span>}
    </div>
  );
}

export function IncludedProducts() {
  return (
    <section>
      <SectionHead
        eyebrow="Included"
        title={
          <>
            Every Sayso product, <span className={soft}>for everyone on your team.</span>
          </>
        }
      />
      <div className="mx-auto grid max-w-[1000px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {INCLUDED_PRODUCTS.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </section>
  );
}
