import Legal, { H2, Mail } from '../_components/Legal';

export const metadata = {
  title: { absolute: 'Terms of Use | OffGrid' },
  alternates: { canonical: 'https://t31k.com/offgrid/terms' },
};

export default function Terms() {
  return (
    <Legal title="Terms of Use" updated="November 25, 2026">
      <p>
        These terms cover your use of the OffGrid iOS app, made by Kaleidoscopical. By using OffGrid
        you agree to them, along with Apple&apos;s{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="text-[#B6E89A]">
          standard Licensed Application End User License Agreement
        </a>.
      </p>

      <H2>AI answers</H2>
      <p>
        OffGrid runs AI models on your device. Their answers can be wrong, incomplete, outdated or
        offensive. Check anything important with a trusted source. OffGrid does not give medical,
        legal, financial or other professional advice.
      </p>

      <H2>Your responsibility</H2>
      <p>
        You are responsible for the models you choose, the files you import, what you ask, and how
        you use the answers. Do not use OffGrid to break the law or harm others.
      </p>

      <H2>Models and licences</H2>
      <p>
        OffGrid lets you download open models published by third parties on Hugging Face. Each model
        has its own licence and rules, set by its publisher, and you agree to follow them. Models
        can be changed or removed by their publishers.
      </p>

      <H2>Device use</H2>
      <p>
        Models are large files. They use storage and data, and running them uses battery and memory.
        Speed depends on your device, and some models may not run on it.
      </p>

      <H2>Purchases</H2>
      <p>
        OffGrid Lifetime is a one-time purchase processed by Apple, and the price is shown before
        you buy. It does not renew. You can restore it on devices that use the same Apple Account.
        Refunds are handled by Apple.
      </p>

      <H2>No warranty</H2>
      <p>
        OffGrid is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest
        extent allowed by law, Kaleidoscopical is not liable for loss or damage arising from your
        use of the app or reliance on its answers. Nothing here limits rights you have by law.
      </p>

      <H2>Changes</H2>
      <p>
        We may update these terms and will post the new version here. Questions: <Mail />.
      </p>
    </Legal>
  );
}
