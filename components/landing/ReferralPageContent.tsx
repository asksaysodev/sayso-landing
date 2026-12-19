import Link from 'next/link';
import { StepsList } from '@/components/landing/StepsList';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/pages/PageHeader';

const STEPS = [
  { id: 1, text: 'Log in to your Sayso account' },
  { id: 2, text: 'Open Account Settings and choose Referrals' },
  { id: 3, text: 'Copy your referral link and send it to an agent' },
  { id: 4, text: 'They get $25 off when they subscribe, and you get $25 in credit after they pay' },
];

export function ReferralPageContent() {
  return (
    <main className="bg-[#F4F4F5] min-h-screen">
      <PageHeader
        standalone
        title="Refer an agent to Sayso"
        intro="The agent you refer gets $25 off, and you get $25 in credit."
      />
      <div className="max-w-[760px] mx-auto px-6 pb-16 md:pb-24">
        <div className="border-t border-[#1D4871]/10" />

        {/* Intro */}
        <section className="mt-10 space-y-4">
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Agents with their own plan, and team owners and admins, can refer other agents and teams. Your referral link is in Account Settings, under Referrals. For screenshots of each step, see{' '}
            <Link href="/help/web-app/referrals/" className="underline hover:text-[#1D4871]">
              Refer an agent and earn credit
            </Link>{' '}
            in the Help Center.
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

        {/* Affiliate */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            Affiliate program
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Coaches, creators and partners who introduce Sayso to real estate agents can apply to the{' '}
            <Link href="/affiliate/" className="underline hover:text-[#1D4871]">
              affiliate program
            </Link>{' '}
            for recurring commission.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* Contact */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            Contact support
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Email us with questions about referrals or credit.
          </p>
          <div>
            <Button href="mailto:support@asksayso.com">support@asksayso.com</Button>
          </div>
        </section>

      </div>
    </main>
  );
}
