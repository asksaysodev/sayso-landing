import { PageHeader } from '@/components/pages/PageHeader';
export function SecurityPage() {
  return (
    <main className="bg-[#F4F4F5] min-h-screen">
      <PageHeader
        standalone
        title="Sayso Security"
        intro="Sayso protects your data, your conversations, and your account access at every level. Security is built into how the product works, not added after."
      />
      <div className="max-w-[760px] mx-auto px-6 pb-16 md:pb-24">
        <div className="border-t border-[#1D4871]/10" />

        {/* 1. Infrastructure & Encryption */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            1. Infrastructure &amp; Encryption
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Sayso runs on secure, managed infrastructure designed for reliability and protection.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Hosted on Heroku (US region)</li>
            <li>Database powered by Supabase (PostgreSQL)</li>
            <li>HTTPS enforced across the platform</li>
            <li>TLS 1.2+ for all connections</li>
            <li>Data encrypted in transit and at rest</li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Your data is protected both while being sent and while stored.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 2. Authentication & Access */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            2. Authentication &amp; Access
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Access is tightly controlled across the system so only the right users can see the right data.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Secure login with Supabase (JWT-based)</li>
            <li>Short-lived session tokens</li>
            <li>Two-factor authentication (2FA) supported</li>
            <li>Server-side validation on every request</li>
            <li>Role-based access controls</li>
            <li>Database-level protection (Row Level Security)</li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            This ensures each account is isolated and protected.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 3. Application Security */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            3. Application Security
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            We actively protect against common vulnerabilities and attacks.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Security headers on our website, including HSTS, clickjacking protection and content-type protection</li>
            <li>Protection against cross-site scripting (XSS)</li>
            <li>Secure API validation and routing</li>
            <li>
              Electron app protections:
              <ul className="mt-2 space-y-1 pl-5 list-disc">
                <li>Context isolation enabled</li>
                <li>Node integration disabled</li>
                <li>Controlled microphone permissions</li>
              </ul>
            </li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            These safeguards reduce risk across both web and desktop environments.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 4. Call Data */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            4. Call Data
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Sayso processes conversations in real time to provide guidance during calls.
          </p>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            We may store:
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Transcripts</li>
            <li>Conversation signals</li>
            <li>Notes</li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            Sayso streams call audio to our transcription provider, AssemblyAI, to create the
            transcript, and uses OpenAI to generate cues and notes from it. AssemblyAI does not keep
            the audio or transcripts, and neither provider trains its models on your data. OpenAI
            keeps requests for up to 30 days to check for abuse, then deletes them.
          </p>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            <a href="/help/support/privacy-and-data/" className="text-[#2367EE] hover:underline">
              Sayso does not keep call recordings
            </a>
            : temporary audio files are deleted once processing
            finishes. We store{' '}
            <a href="/help/web-app/what-is-saved/" className="text-[#2367EE] hover:underline">
              transcripts, conversation signals and notes
            </a>
            , encrypted and
            access-controlled. We only store what is necessary to support the product and improve
            performance.
          </p>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            See every provider we use and the data each one receives in our{' '}
            <a href="/privacy/#service-providers" className="text-[#2367EE] hover:underline">
              list of service providers
            </a>
            .
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 5. Payments */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            5. Payments
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            All payments are handled through Stripe, a trusted and secure payment provider.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Stripe is PCI-compliant</li>
            <li>All transactions are encrypted</li>
            <li>Your billing information is never stored inside Sayso</li>
          </ul>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 6. Monitoring & Backups */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            6. Monitoring &amp; Backups
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            We continuously monitor systems and maintain backups to keep data safe and available.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Application and infrastructure logging</li>
            <li>Alerts for unusual activity</li>
            <li>Database backups</li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            These systems help us detect issues early and recover quickly if needed.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* 7. Incident Response */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            7. Incident Response
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            If a security issue occurs, we follow a clear process to resolve it quickly.
          </p>
          <ul className="space-y-2 text-base text-[#1D4871]/80 leading-relaxed pl-5 list-disc">
            <li>Detect and contain the issue</li>
            <li>Fix the root cause</li>
            <li>Restore systems</li>
            <li>Review and improve</li>
          </ul>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            If users are impacted, we will notify you within 72 hours.
          </p>
        </section>

        <div className="mt-10 border-t border-[#1D4871]/10" />

        {/* Contact */}
        <section className="mt-10 space-y-4">
          <h2 className="font-hero text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#10233A]">
            Questions?
          </h2>
          <p className="text-base text-[#1D4871]/80 leading-relaxed">
            For security questions or to report a vulnerability, email{' '}
            <a href="mailto:security@asksayso.com" className="text-[#2367EE] hover:underline">
              security@asksayso.com
            </a>
            .
          </p>
        </section>

        {/* Bottom spacing */}
        <div className="mt-16" />
      </div>
    </main>
  );
}
