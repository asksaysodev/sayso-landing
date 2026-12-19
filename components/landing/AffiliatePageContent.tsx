import Link from 'next/link';
import { StepsList } from '@/components/landing/StepsList';
import { PageHeader } from '@/components/pages/PageHeader';
import { AffiliateApplyForm } from '@/components/landing/AffiliateApplyForm';

const STEPS = [
  { id: 1, text: 'Apply to become a Sayso affiliate' },
  { id: 2, text: 'Get approved and receive your unique referral code or link' },
  { id: 3, text: 'Share Sayso with your network' },
  { id: 4, text: 'Earn monthly commissions' },
];

export function AffiliatePageContent() {
  return (
    <main className="bg-[#F4F4F5] min-h-screen">
      <PageHeader
        standalone
        title="Become a Sayso affiliate"
        intro="Earn recurring commission by referring agents to Sayso."
      />
      <div className="max-w-[760px] mx-auto px-6 pb-16 md:pb-24">
        <div className="border-t border-[#1D4871]/10" />

        {/* Intro */}
        <section className="mt-10 space-y-4">
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            The affiliate program is for coaches, creators and partners who introduce Sayso to real estate agents.
          </p>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            If you already use Sayso, share your{' '}
            <Link href="/referral/" className="underline hover:text-[#1D4871]">
              referral link
            </Link>{' '}
            instead. The agent gets $25 off, and you get $25 in credit after they pay.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* How it works */}
        <section className="mt-10 space-y-6">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            How it works
          </h2>
          <StepsList steps={STEPS} />
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* Apply */}
        <section className="mt-10 space-y-6">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            Apply
          </h2>
          <AffiliateApplyForm />
        </section>

      </div>
    </main>
  );
}
