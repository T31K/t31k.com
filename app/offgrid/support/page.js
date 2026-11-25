import Legal, { H2, Mail } from '../_components/Legal';

export const metadata = {
  title: { absolute: 'Support | OffGrid' },
  alternates: { canonical: 'https://t31k.com/offgrid/support' },
};

export default function Support() {
  return (
    <Legal title="Support" updated="November 25, 2026">
      <p>Questions, bugs or ideas for OffGrid? Email <Mail />.</p>

      <H2>Does it work with no internet?</H2>
      <p>
        Yes. Once a model is on your phone, you can chat with it in airplane mode. You need a
        connection to download models and to buy or restore a purchase.
      </p>

      <H2>Which model should I choose?</H2>
      <p>
        Open Models and look at the label on each row. It estimates how well the model runs on your
        iPhone. Smaller models are faster and take less storage.
      </p>

      <H2>A download is slow or stuck</H2>
      <p>
        Stay on Wi-Fi, keep OffGrid open and check your free storage. If it still does not finish,
        start it again from the model&apos;s page.
      </p>

      <H2>A model is slow, or the app closes</H2>
      <p>
        The model may be too large for your phone&apos;s memory. Try a smaller model, or lower the
        context length in Parameters.
      </p>

      <H2>How do I restore my purchase?</H2>
      <p>
        Open Settings and tap Restore purchase under the upgrade card. Use the same Apple Account
        you bought it with. For refunds, go to{' '}
        <a href="https://reportaproblem.apple.com" className="text-[#B6E89A]">reportaproblem.apple.com</a>.
      </p>

      <H2>How do I delete my data?</H2>
      <p>
        Use Clear All Chats in Settings, and delete models in Models. Deleting OffGrid removes its
        data from your phone.
      </p>
    </Legal>
  );
}
