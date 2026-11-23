import Legal, { H2, EMAIL } from '../_components/Legal';

export const metadata = { title: 'Support — North Star' };

export default function Support() {
  return (
    <Legal title="Support" updated="November 2026">
      <p>
        Questions, bugs or ideas for North Star? Email{' '}
        <a href={`mailto:${EMAIL}`} className="text-[#D8F23A]">{EMAIL}</a> and a real person will
        get back to you.
      </p>

      <H2>Does it really work with no signal?</H2>
      <p>
        Yes. After the AI model downloads once, every answer is generated on your iPhone. Download
        the model on Wi-Fi before your trip, then use it anywhere.
      </p>

      <H2>The model download is slow or stuck</H2>
      <p>
        Stay on Wi-Fi and keep North Star open. Downloads resume automatically after a stall. If
        it still won&apos;t finish, delete the model in the Models tab and start it again.
      </p>

      <H2>Which model should I use?</H2>
      <p>
        Basecamp is the smallest and fastest. Trail and Summit give better answers and need more
        storage and a newer iPhone. The Models tab shows which one we recommend for your phone.
      </p>

      <H2>Is North Star safe to rely on in an emergency?</H2>
      <p>
        Call emergency services or use a satellite SOS device first. North Star&apos;s first-aid
        answers are grounded in hand-checked guides in the Library, and it is still an AI that can
        make mistakes.
      </p>

      <H2>How do I delete my data?</H2>
      <p>
        Everything is stored on your phone. Delete chats in the app, or delete North Star to
        remove all of its data and models.
      </p>
    </Legal>
  );
}
