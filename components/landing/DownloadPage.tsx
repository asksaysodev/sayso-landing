/** /download: a short pitch, the Get Sayso button and the Sayso widget mid-call. */
import { DownloadButton } from '@/components/landing/DownloadButton';
import { WidgetFigure } from '@/components/pages/WidgetFigure';
import Link from 'next/link';
import { PageHeader } from '@/components/pages/PageHeader';

const link = 'text-[#2367EE] hover:underline';

export function DownloadPage() {
  return (
    <main className="min-h-screen bg-[#F4F4F5]">
      <PageHeader
        standalone
        title="Get Sayso"
        intro={
          <p>
            The download takes about a minute, and you can start your first call right after. See{' '}
            <Link href="/help/desktop-app/install-on-mac/" className={link}>Install Sayso on a Mac</Link>,{' '}
            <Link href="/help/desktop-app/install-on-windows/" className={link}>Install Sayso on Windows</Link> and{' '}
            <Link href="/help/support/system-requirements/" className={link}>System requirements</Link>.
          </p>
        }
      >
        <DownloadButton analyticsId="cta-download-page" />
      </PageHeader>
      <WidgetFigure
        preset="cues"
        label="The Sayso widget during a call, showing live cues and the LPMAMA letters"
        className="mx-auto w-full max-w-[880px] px-4 pb-20 sm:px-6 md:pb-28"
      />
    </main>
  );
}
