import Link from 'next/link';

export const EMAIL = 't31kmunwong@gmail.com';

const PAGES = [
  ['/offgrid/privacy-policy', 'Privacy'],
  ['/offgrid/terms', 'Terms'],
  ['/offgrid/support', 'Support'],
];

export default function Legal({ title, updated, children }) {
  return (
    <main className="min-h-screen bg-black text-[#EDEDED]">
      <div className="mx-auto max-w-2xl px-6 py-14">
        <p className="text-sm font-bold tracking-[0.3em] text-white">OFFGRID</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">{title}</h1>
        {updated && <p className="mt-2 text-sm text-[#8C8C8C]">Last updated {updated}</p>}
        <div className="mt-8 space-y-5 text-[14px] leading-relaxed text-[#C8C8C8]">{children}</div>
        <footer className="mt-14 flex flex-wrap gap-6 border-t border-[#262626] pt-6 text-sm text-[#8C8C8C]">
          {PAGES.map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-[#B6E89A]">{label}</Link>
          ))}
          <a href={`mailto:${EMAIL}`} className="text-[#B6E89A]">{EMAIL}</a>
        </footer>
      </div>
    </main>
  );
}

export function H2({ children }) {
  return (
    <h2 className="pt-3 text-lg font-bold text-white">
      <span className="text-[#B6E89A]">&gt; </span>{children}
    </h2>
  );
}

export function Mail() {
  return <a href={`mailto:${EMAIL}`} className="text-[#B6E89A]">{EMAIL}</a>;
}
