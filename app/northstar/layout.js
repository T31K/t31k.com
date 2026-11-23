import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter' });

export const metadata = {
  title: { absolute: 'North Star — Offline Camping AI' },
  description:
    'North Star is an outdoors AI that runs entirely on your iPhone. Ask about first aid, weather, wildlife and navigation with zero signal.',
  alternates: { canonical: 'https://t31k.com/northstar' },
  openGraph: {
    title: 'North Star — Offline Camping AI',
    description: 'An outdoors AI that runs entirely on your iPhone. Works with zero signal.',
    url: 'https://t31k.com/northstar',
    siteName: 'North Star',
    type: 'website',
  },
};

// Standalone page: undo t31k.com's global body stripes, nes.css cursor, fonts and colors.
const RESET = `
html,body{overflow:auto !important;height:auto !important;cursor:auto !important;background:#0E100C !important;background-image:none !important;color:#E8EAE3 !important;font-family:var(--font-inter),system-ui,sans-serif !important;}
.ns-root a,.ns-root button{cursor:pointer;}
`;

export const viewport = {
  themeColor: '#0E100C',
};

export default function NorthStarLayout({ children }) {
  return (
    <div className={`ns-root ${inter.variable}`} style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      <style dangerouslySetInnerHTML={{ __html: RESET }} />
      {children}
    </div>
  );
}
