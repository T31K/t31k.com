import Link from 'next/link';

export const EMAIL = 't31kmunwong@gmail.com';

export default function Legal({ title, updated, children }) {
  return (
    <main className="min-h-screen bg-[#0B0D0A] text-[#E8EAE3]">
      <div className="mx-auto max-w-2xl px-6 py-14">
        <Link href="/northstar" className="text-sm font-medium text-[#9BA197] hover:text-[#D8F23A]">
          ← North Star
        </Link>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">{title}</h1>
        {updated && <p className="mt-2 text-sm text-[#7C8378]">Last updated {updated}</p>}
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[#C9CDC4]">
          {children}
        </div>
        <footer className="mt-14 border-t border-[#23271F] pt-6 text-sm text-[#7C8378]">
          Questions? <a href={`mailto:${EMAIL}`} className="text-[#D8F23A]">{EMAIL}</a>
        </footer>
      </div>
    </main>
  );
}

export function H2({ children }) {
  return <h2 className="pt-3 text-xl font-semibold text-white">{children}</h2>;
}
