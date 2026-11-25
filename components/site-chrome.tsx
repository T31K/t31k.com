'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ModeToggle } from '@/components/mode-toggle';

// Standalone product pages (own branding, no t31k.com chrome).
const STANDALONE = ['/northstar', '/offgrid'];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  if (STANDALONE.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return <>{children}</>;
  }
  return (
    <div className="mx-auto py-10 px-4">
      <header className="hidden">
        <div className="flex items-center justify-between">
          <ModeToggle />
          <nav className="ml-auto text-sm font-medium space-x-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
      </header>
      <main className="flex flex-col py-24 justify-center items-center">{children}</main>
    </div>
  );
}
