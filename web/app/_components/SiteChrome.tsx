'use client';

// Renders the global app chrome (Navbar + Footer) around the page, except on standalone marketing
// routes like /launch, which bring their own topbar and go "outside" the app shell.
import { usePathname } from 'next/navigation';

const BARE_PREFIXES = ['/your-exchange'];

export function SiteChrome({ nav, footer, children }: { nav: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const bare = BARE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  return (
    <>
      {!bare && nav}
      {children}
      {!bare && footer}
    </>
  );
}
