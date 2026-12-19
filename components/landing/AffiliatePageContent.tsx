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
        title="Become a Sayso Affiliate"
        intro="Earn recurring commission by referring users to Sayso."
      />
      <div className="max-w-[760px] mx-auto px-6 pb-16 md:pb-24">
        <div className="border-t border-[#1D4871]/10" />

        {/* Intro */}
        <section className="mt-10 space-y-4">
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            This program is designed for coaches, creators, and partners who introduce Sayso to their networks.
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
            Ready to apply?
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Fill out the form, then pick a time to talk. We approve affiliates on that call.
          </p>
          <AffiliateApplyForm />
        </section>

      </div>
    </main>
  );
}
