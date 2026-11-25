import { JetBrains_Mono } from 'next/font/google';

const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-og-mono' });

export const metadata = {
  title: { absolute: 'OffGrid' },
  description: 'OffGrid runs open AI models on your iPhone.',
};

export const viewport = { themeColor: '#000000' };

// Standalone pages: undo t31k.com's global body stripes, cursor, fonts and colors.
const RESET = `
html,body{overflow:auto !important;height:auto !important;cursor:auto !important;background:#000 !important;background-image:none !important;color:#EDEDED !important;font-family:var(--font-og-mono),ui-monospace,monospace !important;}
.og-root a,.og-root button{cursor:pointer;}
`;

export default function OffGridLayout({ children }) {
  return (
    <div className={`og-root ${mono.variable}`} style={{ fontFamily: 'var(--font-og-mono), ui-monospace, monospace' }}>
      <style dangerouslySetInnerHTML={{ __html: RESET }} />
      {children}
    </div>
  );
}
