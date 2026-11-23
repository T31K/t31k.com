import Link from 'next/link';
import { EMAIL } from './_components/Legal';

export const metadata = { title: { absolute: 'North Star — Offline Camping AI' } };

const features = [
  ['Works with zero signal', 'The AI model runs on your iPhone, so it answers deep in the backcountry.'],
  ['Grounded first aid', 'Safety answers draw on hand-checked guides for bites, hypothermia, heat and more.'],
  ['Field tools', 'GPS coordinates, compass and quick references that work offline.'],
  ['Private by design', 'No account and no tracking. Your chats never leave your phone.'],
];

export default function NorthStar() {
  return (
    <main className="min-h-screen bg-[#0B0D0A] text-[#E8EAE3]">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8F23A]">North Star</p>
        <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          Your outdoors AI.<br />Fully offline.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[#C9CDC4]">
          Ask about first aid, weather, wildlife, water and navigation anywhere, even with no bars.
          North Star runs entirely on your iPhone.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {features.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-[#23271F] bg-[#13160F] p-6">
              <div className="mb-3 h-1.5 w-8 rounded-full bg-[#D8F23A]" />
              <h2 className="text-lg font-semibold text-white">{t}</h2>
              <p className="mt-2 text-[15px] text-[#9BA197]">{d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm text-[#7C8378]">
          In an emergency, always call emergency services first.
        </p>

        <footer className="mt-16 flex flex-wrap gap-6 border-t border-[#23271F] pt-6 text-sm text-[#9BA197]">
          <Link href="/northstar/privacy-policy" className="hover:text-[#D8F23A]">Privacy</Link>
          <Link href="/northstar/terms" className="hover:text-[#D8F23A]">Terms</Link>
          <Link href="/northstar/support" className="hover:text-[#D8F23A]">Support</Link>
          <a href={`mailto:${EMAIL}`} className="hover:text-[#D8F23A]">{EMAIL}</a>
          <span className="ml-auto">© 2026 Kaleidoscopical</span>
        </footer>
      </div>
    </main>
  );
}
