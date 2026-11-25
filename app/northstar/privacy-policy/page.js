import Legal, { H2, EMAIL } from '../_components/Legal';

export const metadata = { title: 'Privacy Policy — North Star' };

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="November 2026">
      <p>
        North Star is an outdoors assistant that runs its AI model entirely on your iPhone.
        It was built to work with zero signal, so your data stays on your device. This policy
        explains the little that ever leaves it.
      </p>

      <H2>No account</H2>
      <p>North Star has no sign-up, login, email or password.</p>

      <H2>What stays on your phone</H2>
      <p>
        Your chats, any photos you ask about, your onboarding answers (such as your name, trip
        types and experience level) and your settings are stored only on your device. The AI
        model reads them locally to answer you. We have no servers that receive them and we
        cannot see them.
      </p>

      <H2>Location</H2>
      <p>
        If you allow it, North Star uses your location only on your phone to show your GPS
        coordinates on the Tools page. GPS works with no signal, and your location is never
        sent anywhere.
      </p>

      <H2>Camera and photos</H2>
      <p>
        If you choose to snap or pick a photo of a plant, bug, track or piece of gear, it is
        processed by the on-device model and stays on your phone.
      </p>

      <H2>Model downloads</H2>
      <p>
        The AI model files are downloaded once from Hugging Face. Like any download, Hugging
        Face receives the IP address and basic request details of that download. After the
        model is on your phone, North Star needs no internet connection.
      </p>

      <H2>Analytics and tracking</H2>
      <p>
        North Star contains no advertising and does not track you across other apps or websites.
        Apart from the purchase information described below, we do not collect usage data.
      </p>

      <H2>Purchases</H2>
      <p>
        North Star is free to download and offers an optional one-time purchase, North Star
        Lifetime. Purchases are processed by Apple, and we never see your payment details. We use
        RevenueCat to confirm and restore purchases. The app contacts RevenueCat when it opens,
        including before any purchase. RevenueCat receives a random app user ID, purchase history
        and technical details such as device type, OS version, country and IP address, under its
        own privacy policy. We use this to unlock what you bought and to understand sales.
      </p>

      <H2>Deleting your data</H2>
      <p>
        Everything lives on your device. Deleting a chat removes it, and deleting the app
        removes all of North Star&apos;s data, including downloaded models. To ask about purchase
        records held by RevenueCat, or to have them deleted, email us. Apple keeps its own purchase
        records.
      </p>

      <H2>Children</H2>
      <p>North Star is not directed to children under 13, and we do not knowingly collect their data.</p>

      <H2>Changes</H2>
      <p>
        If we update this policy we&apos;ll post the new version here with a fresh date. Contact us
        anytime at <a href={`mailto:${EMAIL}`} className="text-[#D8F23A]">{EMAIL}</a>.
      </p>
    </Legal>
  );
}
